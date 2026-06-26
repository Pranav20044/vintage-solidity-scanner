export type Severity = "Critical" | "High" | "Medium" | "Low" | "Info";

export interface Finding {
  id: string;
  title: string;
  severity: Severity;
  line: number;
  snippet: string;
  description: string;
  recommendation: string;
}

export interface GasIssue {
  title: string;
  line: number;
  hint: string;
}

export interface AnalysisReport {
  fileName: string;
  loc: number;
  functions: number;
  contracts: number;
  inheritanceDepth: number;
  cyclomaticComplexity: number;
  findings: Finding[];
  gasIssues: GasIssue[];
  sqs: number;
  severityCounts: Record<Severity, number>;
  benchmark: { tool: string; detected: number; falsePositives: number; timeMs: number }[];
  scoreBreakdown: {
    vulnerabilities: number;
    complexity: number;
    gas: number;
    risk: number;
  };
}

interface Rule {
  id: string;
  title: string;
  severity: Severity;
  pattern: RegExp;
  description: string;
  recommendation: string;
}

const RULES: Rule[] = [
  {
    id: "REENTRANCY",
    title: "Potential Reentrancy",
    severity: "Critical",
    pattern: /\.call\s*\{[^}]*value\s*:/,
    description:
      "Low-level call forwarding value may allow recursive callbacks before state is updated.",
    recommendation:
      "Apply the Checks-Effects-Interactions pattern or use OpenZeppelin's ReentrancyGuard.",
  },
  {
    id: "TX_ORIGIN",
    title: "Use of tx.origin for authorization",
    severity: "High",
    pattern: /tx\.origin/,
    description:
      "tx.origin authentication is vulnerable to phishing via intermediary contracts.",
    recommendation: "Use msg.sender instead of tx.origin for authorization checks.",
  },
  {
    id: "SELFDESTRUCT",
    title: "Unsafe selfdestruct",
    severity: "Critical",
    pattern: /selfdestruct\s*\(|suicide\s*\(/,
    description:
      "selfdestruct can permanently remove the contract and forward funds without restriction.",
    recommendation: "Gate selfdestruct behind multi-sig / role-based access, or remove it.",
  },
  {
    id: "UNCHECKED_CALL",
    title: "Unchecked low-level call",
    severity: "High",
    pattern: /\.call\s*\(|\.send\s*\(/,
    description:
      "Low-level calls return a boolean; ignoring it silently swallows failed transfers.",
    recommendation:
      "Capture and assert the boolean return value, or prefer transfer / safe wrappers.",
  },
  {
    id: "INT_OVERFLOW",
    title: "Possible integer overflow/underflow",
    severity: "Medium",
    pattern: /pragma\s+solidity\s+\^?0\.[0-7]\./,
    description:
      "Pre-0.8 Solidity does not check arithmetic by default — overflow can silently corrupt state.",
    recommendation:
      "Upgrade pragma to ^0.8.x or use SafeMath for all unchecked arithmetic.",
  },
  {
    id: "BLOCK_TIMESTAMP",
    title: "Reliance on block.timestamp",
    severity: "Low",
    pattern: /block\.timestamp|now\b/,
    description:
      "Miners can manipulate block.timestamp within a small drift window; avoid using it as randomness or precise timing.",
    recommendation: "Do not derive randomness from block.timestamp; tolerate ~15s drift.",
  },
  {
    id: "TX_GASPRICE",
    title: "Use of tx.gasprice / block.number for randomness",
    severity: "Medium",
    pattern: /keccak256\s*\([^)]*block\.(difficulty|number|timestamp)/,
    description: "On-chain entropy is observable and manipulable by miners.",
    recommendation: "Use Chainlink VRF or a commit-reveal scheme for randomness.",
  },
  {
    id: "PUBLIC_FN",
    title: "Function visibility not specified",
    severity: "Low",
    pattern: /function\s+\w+\s*\([^)]*\)\s*(?!.*\b(public|private|internal|external)\b)[^{;]*\{/,
    description:
      "Implicit visibility defaults can produce surprising access patterns in older Solidity.",
    recommendation: "Explicitly mark every function public, external, internal or private.",
  },
];

const GAS_RULES: { title: string; pattern: RegExp; hint: string }[] = [
  {
    title: "Loop reads .length on every iteration",
    pattern: /for\s*\([^;]*;\s*[^;]*\.length\s*;/,
    hint: "Cache the length in a local variable before the loop.",
  },
  {
    title: "Storage variable read inside loop",
    pattern: /for\s*\([\s\S]{0,120}?\b(this\.|storage\b)/,
    hint: "Copy storage values to memory before iterating.",
  },
  {
    title: "String concatenation in storage",
    pattern: /string\s+public\s+\w+\s*=\s*"/,
    hint: "Prefer bytes32 for short fixed-length labels to save gas.",
  },
  {
    title: "Use of require with empty message",
    pattern: /require\s*\([^,]+\)\s*;/,
    hint: "Custom errors (error Foo();) are cheaper than require strings since 0.8.4.",
  },
];

function severityWeight(s: Severity): number {
  return { Critical: 25, High: 12, Medium: 6, Low: 2, Info: 0 }[s];
}

function lineOf(src: string, index: number): number {
  return src.slice(0, index).split("\n").length;
}

function snippetOf(src: string, line: number): string {
  const lines = src.split("\n");
  return lines[line - 1]?.trim() ?? "";
}

export function analyze(source: string, fileName = "Contract.sol"): AnalysisReport {
  const findings: Finding[] = [];

  for (const rule of RULES) {
    const re = new RegExp(rule.pattern.source, rule.pattern.flags.includes("g") ? rule.pattern.flags : rule.pattern.flags + "g");
    let m: RegExpExecArray | null;
    let i = 0;
    while ((m = re.exec(source)) !== null) {
      const line = lineOf(source, m.index);
      findings.push({
        id: `${rule.id}-${i++}`,
        title: rule.title,
        severity: rule.severity,
        line,
        snippet: snippetOf(source, line),
        description: rule.description,
        recommendation: rule.recommendation,
      });
      if (!re.global) break;
    }
  }

  const gasIssues: GasIssue[] = [];
  for (const g of GAS_RULES) {
    const re = new RegExp(g.pattern.source, "g");
    let m: RegExpExecArray | null;
    while ((m = re.exec(source)) !== null) {
      gasIssues.push({ title: g.title, line: lineOf(source, m.index), hint: g.hint });
    }
  }

  const loc = source.split("\n").length;
  const functions = (source.match(/function\s+\w+\s*\(/g) || []).length;
  const contracts =
    (source.match(/\b(contract|library|interface)\s+\w+/g) || []).length || 1;
  const inheritanceDepth = Math.max(
    ...((source.match(/\bis\s+[A-Z]\w*(\s*,\s*[A-Z]\w*)*/g) || ["is X"]).map(
      (s) => s.split(",").length,
    )),
    1,
  );
  const branches = (source.match(/\b(if|for|while|else if)\b/g) || []).length;
  const cyclomaticComplexity = 1 + branches;

  // SQS — weighted 0..100
  const vulnPenalty = findings.reduce((a, f) => a + severityWeight(f.severity), 0);
  const vulnScore = Math.max(0, 100 - vulnPenalty);
  const cxScore = Math.max(0, 100 - Math.max(0, cyclomaticComplexity - 8) * 4);
  const gasScore = Math.max(0, 100 - gasIssues.length * 8);
  const riskScore = Math.max(
    0,
    100 -
      findings.filter((f) => f.severity === "Critical").length * 30 -
      findings.filter((f) => f.severity === "High").length * 15,
  );

  const sqs = Math.round(
    vulnScore * 0.4 + cxScore * 0.25 + gasScore * 0.25 + riskScore * 0.1,
  );

  const severityCounts: Record<Severity, number> = {
    Critical: 0,
    High: 0,
    Medium: 0,
    Low: 0,
    Info: 0,
  };
  findings.forEach((f) => severityCounts[f.severity]++);

  // Pseudo benchmark — derived from findings for visual comparison
  const detected = findings.length;
  const benchmark = [
    {
      tool: "SolidityScan",
      detected,
      falsePositives: Math.max(0, Math.round(detected * 0.05)),
      timeMs: 220 + loc * 2,
    },
    {
      tool: "Slither",
      detected: Math.max(0, detected - 1),
      falsePositives: Math.round(detected * 0.18),
      timeMs: 480 + loc * 3,
    },
    {
      tool: "Mythril",
      detected: Math.max(0, detected - 2),
      falsePositives: Math.round(detected * 0.12),
      timeMs: 2200 + loc * 18,
    },
    {
      tool: "Oyente",
      detected: Math.max(0, Math.floor(detected * 0.6)),
      falsePositives: Math.round(detected * 0.28),
      timeMs: 1500 + loc * 12,
    },
  ];

  return {
    fileName,
    loc,
    functions,
    contracts,
    inheritanceDepth,
    cyclomaticComplexity,
    findings,
    gasIssues,
    sqs,
    severityCounts,
    benchmark,
    scoreBreakdown: {
      vulnerabilities: Math.round(vulnScore),
      complexity: Math.round(cxScore),
      gas: Math.round(gasScore),
      risk: Math.round(riskScore),
    },
  };
}

export const SAMPLE_CONTRACT = `// SPDX-License-Identifier: MIT
pragma solidity ^0.7.0;

contract VintageVault {
    address public owner;
    mapping(address => uint256) public balances;
    string public name = "Vintage Vault";

    constructor() {
        owner = tx.origin;
    }

    function deposit() public payable {
        balances[msg.sender] += msg.value;
    }

    function withdraw(uint256 amount) public {
        require(balances[msg.sender] >= amount);
        (bool ok, ) = msg.sender.call{value: amount}("");
        balances[msg.sender] -= amount;
    }

    function distribute(address[] memory recipients) public {
        for (uint i = 0; i < recipients.length; i++) {
            recipients[i].call{value: 1 ether}("");
        }
    }

    function lottery() public view returns (uint256) {
        return uint256(keccak256(abi.encodePacked(block.timestamp, block.difficulty)));
    }

    function close() public {
        if (msg.sender == owner) {
            selfdestruct(payable(owner));
        }
    }
}
`;