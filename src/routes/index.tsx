import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { PageShell, Ornament } from "@/components/SiteChrome";
import {
  ShieldCheck,
  Gauge,
  Scale,
  BookOpen,
  Hammer,
  Telescope,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SolidityScan — Smart Contract Vulnerability & Quality Analyzer" },
      {
        name: "description",
        content:
          "An old-world atelier for modern smart contracts. Static analysis, gas efficiency, and the Smart Contract Quality Score (SQS).",
      },
      { property: "og:title", content: "SolidityScan — Vintage Smart Contract Audit" },
      {
        property: "og:description",
        content:
          "Detect vulnerabilities, score gas efficiency, and benchmark against Slither, Mythril and Oyente — bound in parchment.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PageShell>
      <Hero />
      <Features />
      <SQSPreview />
      <Workflow />
    </PageShell>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-ink/30">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.2fr_1fr] md:items-center md:py-28">
        <div>
          <div className="smallcaps mb-5 inline-block border-y border-ink/40 py-1 text-[10px] text-sepia">
            // smart-contract intrusion lab · v2.1.0
          </div>
          <h1 className="font-display text-5xl leading-[1.02] text-ink md:text-7xl">
            <span className="neon-text">break_</span>
            <br />
            the contract
            <br />
            before<span className="text-cyber"> they </span>do.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-sepia md:text-lg">
            <span className="text-neon">›</span> A static-analysis &amp;
            quality-scoring engine for EVM smart contracts. Catch reentrancy,
            overflow, <code className="text-cyber">tx.origin</code> abuse,
            <code className="text-cyber"> selfdestruct</code> traps and gas
            leaks — then collapse it all into a single 0–100
            <span className="text-neon"> SQS</span> score.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/analyze"
              className="inline-flex items-center gap-2 rounded-sm border border-neon bg-neon px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[oklch(0.10_0.02_165)] shadow-[0_0_30px_-4px_var(--neon)] transition-all hover:shadow-[0_0_40px_-2px_var(--neon)]"
            >
              <Hammer className="size-4" /> ./run --audit
            </Link>
            <Link
              to="/benchmark"
              className="inline-flex items-center gap-2 rounded-sm border border-cyber/60 bg-cyber/5 px-6 py-3 text-xs uppercase tracking-[0.22em] text-cyber transition-colors hover:bg-cyber/15"
            >
              <Scale className="size-4" /> ./benchmark
            </Link>
          </div>
          <div className="mt-10 grid max-w-md grid-cols-3 gap-4 border-y border-ink/30 py-4 text-center">
            {[
              ["0x0C", "detectors"],
              ["0—100", "sqs scale"],
              ["4", "tools diffed"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-display text-2xl text-neon">{n}</div>
                <div className="smallcaps mt-1 text-[10px] text-sepia">{l}</div>
              </div>
            ))}
          </div>
        </div>
        <ManuscriptCard />
      </div>
    </section>
  );
}

function ManuscriptCard() {
  return (
    <div className="paper frame-deco relative rounded-sm p-8">
      <div className="smallcaps text-center text-[10px] text-sepia">
        // last_scan.report
      </div>
      <div className="ornament-rule my-3 text-xs" />
      <div className="text-center">
        <div className="smallcaps text-[10px] text-sepia">SmartContract.SQS</div>
        <div className="mt-2 font-display text-7xl leading-none neon-text">
          74<span className="text-3xl text-sepia">/100</span>
        </div>
        <div className="mt-1 smallcaps text-[10px] text-cyber">status · honourable</div>
      </div>
      <div className="ornament-rule my-5 text-xs" />
      <ul className="space-y-2 font-mono text-xs text-ink">
        <li className="flex justify-between"><span><span className="text-destructive">●</span> reentrancy</span><span className="text-destructive">CRIT · L24</span></li>
        <li className="flex justify-between"><span><span className="text-destructive">●</span> tx.origin</span><span className="text-destructive">HIGH · L11</span></li>
        <li className="flex justify-between"><span><span className="text-gold">●</span> unchecked_call</span><span className="text-gold">MED · L31</span></li>
        <li className="flex justify-between"><span><span className="text-cyber">●</span> block.timestamp</span><span className="text-cyber">LOW · L42</span></li>
      </ul>
      <div className="ornament-rule my-5 text-xs" />
      <div className="grid grid-cols-4 gap-2 text-center text-[10px]">
        {[
          ["VULN", 68],
          ["CPLX", 82],
          ["GAS", 71],
          ["RISK", 80],
        ].map(([k, v]) => (
          <div key={k as string} className="border border-neon/20 bg-neon/5 p-2">
            <div className="font-display text-lg text-neon">{v}</div>
            <div className="smallcaps text-sepia">{k}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Features() {
  const items = [
    {
      icon: ShieldCheck,
      title: "Vulnerability Detectors",
      body: "Reentrancy, overflow, tx.origin, unchecked external calls, unsafe selfdestruct — twelve rule-based detectors, ranked by severity.",
    },
    {
      icon: Gauge,
      title: "Gas Efficiency Audit",
      body: "Locate looping storage reads, redundant strings, and require-string overhead. Each warning bears a remediation hint.",
    },
    {
      icon: BookOpen,
      title: "Quality Score (SQS)",
      body: "A single 0–100 measure compounding vulnerability, complexity, gas, and risk — like a credit score for your contract.",
    },
    {
      icon: Scale,
      title: "Comparative Benchmark",
      body: "Side-by-side against Slither, Mythril, and Oyente: detections, false positives, and execution time.",
    },
    {
      icon: Telescope,
      title: "AST-Based Inspection",
      body: "Source parsed with care; findings reported inline with the offending line and a hand-set recommendation.",
    },
    {
      icon: Hammer,
      title: "Audit-Ready Report",
      body: "An archival dossier of findings, charts, and scores — printable on parchment or PDF.",
    },
  ];
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="text-center">
        <div className="smallcaps text-xs text-sepia">Chapter II</div>
        <h2 className="mt-2 font-display text-4xl text-ink ink-shadow md:text-5xl">
          A Workshop of Six Instruments
        </h2>
        <Ornament label="✦ Tools of the Atelier ✦" />
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map(({ icon: Icon, title, body }) => (
          <article key={title} className="paper rounded-sm p-6">
            <div className="mb-4 inline-flex items-center justify-center rounded-sm border border-ink/40 bg-parchment-dark/40 p-3">
              <Icon className="size-5 text-oxblood" />
            </div>
            <h3 className="font-display text-2xl text-ink">{title}</h3>
            <div className="ornament-rule my-3 text-xs" />
            <p className="font-serif text-[15px] leading-relaxed text-sepia">{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function SQSPreview() {
  return (
    <section className="border-y border-ink/30 bg-parchment-dark/40 py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2 md:items-center">
        <div>
          <div className="smallcaps text-xs text-sepia">Chapter III</div>
          <h2 className="mt-2 font-display text-4xl text-ink md:text-5xl">
            The Smart Contract <em className="text-oxblood">Quality Score</em>
          </h2>
          <p className="mt-4 max-w-md font-serif text-lg text-sepia">
            One number, distilled with care — composed of four parts in
            classical proportion.
          </p>
          <ul className="mt-6 space-y-3 font-serif text-ink">
            <li className="flex items-baseline justify-between border-b border-dashed border-ink/30 pb-2">
              <span>Vulnerability severity</span>
              <span className="smallcaps text-sepia">40 percent</span>
            </li>
            <li className="flex items-baseline justify-between border-b border-dashed border-ink/30 pb-2">
              <span>Code complexity</span>
              <span className="smallcaps text-sepia">25 percent</span>
            </li>
            <li className="flex items-baseline justify-between border-b border-dashed border-ink/30 pb-2">
              <span>Gas efficiency</span>
              <span className="smallcaps text-sepia">25 percent</span>
            </li>
            <li className="flex items-baseline justify-between">
              <span>Risk patterns</span>
              <span className="smallcaps text-sepia">10 percent</span>
            </li>
          </ul>
        </div>
        <div className="terminal-panel rounded-sm p-6 text-sm">
          <div className="mb-3 flex items-center gap-2 text-xs opacity-70">
            <span className="size-2 rounded-full bg-[oklch(0.7_0.18_30)]"></span>
            <span className="size-2 rounded-full bg-[oklch(0.8_0.15_85)]"></span>
            <span className="size-2 rounded-full bg-[oklch(0.75_0.18_140)]"></span>
            <span className="ml-2">solidityscan ~ audit.log</span>
          </div>
          <pre className="whitespace-pre-wrap text-[12.5px] leading-6">{`$ solidityscan audit VintageVault.sol
› parsing ………………… ok
› ast nodes ………… 142
› running detectors …… 12/12
› ────────────────────────────
› CRITICAL  Reentrancy        L24
› HIGH      tx.origin auth    L11
› MEDIUM    Unchecked call    L31
› LOW       block.timestamp   L42
› ────────────────────────────
› SQS  ▮▮▮▮▮▮▮▮▮▮▯▯▯▯▯  74/100
› verdict: HONOURABLE`}</pre>
        </div>
      </div>
    </section>
  );
}

function Workflow() {
  const steps = [
    ["I", "Submit", "Drop a .sol file or paste source into the parchment editor."],
    ["II", "Parse", "The engine builds an Abstract Syntax Tree of every contract."],
    ["III", "Detect", "Rule-based detectors flag vulnerabilities & gas waste."],
    ["IV", "Score", "Findings compose the Smart Contract Quality Score."],
    ["V", "Compare", "Benchmark against Slither, Mythril and Oyente."],
  ];
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="text-center">
        <div className="smallcaps text-xs text-sepia">Chapter IV</div>
        <h2 className="mt-2 font-display text-4xl text-ink md:text-5xl">
          The Procedure, in Five Acts
        </h2>
        <Ornament />
      </div>
      <ol className="grid gap-4 md:grid-cols-5">
        {steps.map(([n, title, body]) => (
          <li key={n} className="paper relative rounded-sm p-5 text-center">
            <div className="font-display text-4xl text-oxblood">{n}</div>
            <div className="smallcaps mt-2 text-[11px] text-ink">{title}</div>
            <div className="ornament-rule my-2 text-xs" />
            <p className="font-serif text-sm leading-snug text-sepia">{body}</p>
          </li>
        ))}
      </ol>
      <div className="mt-12 text-center">
        <Link
          to="/analyze"
          className="inline-flex items-center gap-2 rounded-sm border border-ink bg-oxblood px-8 py-3 text-xs uppercase tracking-[0.22em] text-parchment shadow-[3px_3px_0_0_var(--ink)] transition-transform hover:-translate-y-0.5"
        >
          Commence the Audit
        </Link>
      </div>
    </section>
  );
}
