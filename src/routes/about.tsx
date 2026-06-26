import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Ornament } from "@/components/SiteChrome";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — SolidityScan" },
      {
        name: "description",
        content:
          "About SolidityScan — a unified static analysis and quality-scoring platform for Ethereum smart contracts, by Dr. D. Y. Patil Institute of Technology, Pimpri.",
      },
      { property: "og:title", content: "About — SolidityScan" },
      {
        property: "og:description",
        content:
          "Architecture, abstract, definitions and authors behind the SolidityScan project.",
      },
    ],
  }),
  component: About,
});

const DEFS = [
  ["Blockchain", "A distributed digital ledger that stores records across many computers in a secure, tamper-resistant fashion."],
  ["Smart Contract", "Self-executing programs that automatically carry out agreements written in code on blockchain networks such as Ethereum."],
  ["Solidity", "A contract-oriented programming language for the Ethereum platform, influenced by JavaScript, Python, and C++."],
  ["Static Analysis", "Examining source code without running it, to identify vulnerabilities, inefficiencies, or logic errors early."],
  ["Gas Efficiency", "How effectively a contract uses computational resources on the Ethereum network."],
  ["SQS", "Smart Contract Quality Score — a composite 0–100 measure of security, complexity, and gas usage."],
  ["Reentrancy", "A class of attack where a malicious contract repeatedly invokes a vulnerable function before it finishes execution."],
  ["AST", "Abstract Syntax Tree — a hierarchical representation of program structure used for analysis."],
];

const TEAM = [
  { role: "Guide", name: "Prof. Bharti Sahu", email: "bharti.sahu@dypvp.edu.in" },
  { role: "Author", name: "Kalyani Patil", email: "kalyanipatil1909@gmail.com" },
  { role: "Author", name: "Ashlesha Sangle", email: "ashleshasangle27@gmail.com" },
  { role: "Author", name: "Pranav Patil", email: "patilpranav380@gmail.com" },
  { role: "Author", name: "Sharyu Patil", email: "Sharyu2701@gmail.com" },
];

const MODULES = [
  ["Frontend Interface", "React + Tailwind with drag-and-drop upload, syntax-highlighted inline findings, and severity colour coding."],
  ["Backend Engine", "Node.js + Express controller handling files, triggering analysis, and normalizing external tool output to JSON."],
  ["Static Analysis Engine", "Solidity is parsed into an AST; rule-based detectors find reentrancy, overflow, unchecked calls, tx.origin, unsafe selfdestruct."],
  ["Quality Scoring Module", "Composes the Smart Contract Quality Score from vulnerability severity, complexity, gas efficiency, and risk."],
  ["Benchmarking Module", "Runs against Mythril, Slither, and Oyente; compares detection accuracy, false positives, execution time."],
  ["Database & Visualization", "MongoDB-backed storage with interactive charts and audit-ready PDF export."],
];

function About() {
  return (
    <PageShell>
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="text-center">
          <div className="smallcaps text-xs text-sepia">Colophon</div>
          <h1 className="mt-2 font-display text-5xl text-ink ink-shadow md:text-6xl">
            On SolidityScan
          </h1>
          <Ornament label="✦ Abstract ✦" />
          <p className="mx-auto max-w-3xl font-serif text-lg leading-relaxed text-ink">
            Smart contracts bring powerful automation to blockchain systems —
            yet they carry serious risks: coding mistakes, logic vulnerabilities,
            and inefficient gas usage. <em>SolidityScan</em> is a static-analysis
            tool that checks Solidity contracts for vulnerabilities, assesses
            code complexity, and identifies gas-usage inefficiencies. It
            distils security, maintainability, and efficiency into a single
            0–100 <em>Smart Contract Quality Score</em>.
          </p>
        </div>

        <Ornament label="✦ The Six Modules ✦" />
        <div className="grid gap-5 md:grid-cols-2">
          {MODULES.map(([title, body]) => (
            <article key={title} className="paper rounded-sm p-5">
              <h3 className="font-display text-xl text-ink">{title}</h3>
              <div className="ornament-rule my-2 text-xs" />
              <p className="font-serif text-[15px] text-sepia">{body}</p>
            </article>
          ))}
        </div>

        <Ornament label="✦ Basic Definitions ✦" />
        <dl className="paper grid gap-x-8 gap-y-3 rounded-sm p-6 md:grid-cols-2">
          {DEFS.map(([term, body]) => (
            <div key={term} className="border-b border-dashed border-ink/30 pb-2">
              <dt className="font-display text-lg text-ink">{term}</dt>
              <dd className="font-serif text-sm text-sepia">{body}</dd>
            </div>
          ))}
        </dl>

        <Ornament label="✦ Authors ✦" />
        <div className="grid gap-4 md:grid-cols-3">
          {TEAM.map((p) => (
            <div key={p.name} className="paper rounded-sm p-5 text-center">
              <div className="smallcaps text-[10px] text-sepia">{p.role}</div>
              <div className="mt-1 font-display text-xl text-ink">{p.name}</div>
              <div className="ornament-rule my-2 text-xs" />
              <a
                href={`mailto:${p.email}`}
                className="font-mono text-xs text-oxblood hover:underline"
              >
                {p.email}
              </a>
            </div>
          ))}
        </div>
        <div className="mt-6 text-center font-serif text-sm text-sepia">
          Dr. D. Y. Patil Institute of Technology · Department of Computer
          Engineering · Pimpri, India
        </div>
      </section>
    </PageShell>
  );
}