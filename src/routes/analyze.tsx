import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useRef, useState } from "react";
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Upload, FileCode2, Hammer, FileDown, RefreshCcw } from "lucide-react";
import { PageShell, Ornament } from "@/components/SiteChrome";
import {
  analyze,
  SAMPLE_CONTRACT,
  type AnalysisReport,
  type Severity,
} from "@/lib/analyzer";

export const Route = createFileRoute("/analyze")({
  head: () => ({
    meta: [
      { title: "Analyzer — SolidityScan" },
      {
        name: "description",
        content:
          "Upload or paste a Solidity contract to scan for vulnerabilities, gas inefficiencies, and receive a Smart Contract Quality Score.",
      },
      { property: "og:title", content: "Analyzer — SolidityScan" },
      {
        property: "og:description",
        content:
          "Inline vulnerability findings, gas hints, and a 0–100 Smart Contract Quality Score.",
      },
    ],
  }),
  component: AnalyzePage,
});

const SEVERITY_COLOR: Record<Severity, string> = {
  Critical: "var(--oxblood)",
  High: "oklch(0.55 0.16 35)",
  Medium: "var(--gold)",
  Low: "var(--teal-vintage)",
  Info: "var(--sepia)",
};

function AnalyzePage() {
  const [source, setSource] = useState(SAMPLE_CONTRACT);
  const [fileName, setFileName] = useState("VintageVault.sol");
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [running, setRunning] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  const run = () => {
    setRunning(true);
    setTimeout(() => {
      setReport(analyze(source, fileName));
      setRunning(false);
    }, 450);
  };

  const onFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      setSource(String(reader.result ?? ""));
      setFileName(file.name);
      setReport(null);
    };
    reader.readAsText(file);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files?.[0];
    if (f) onFile(f);
  };

  const reset = () => {
    setSource(SAMPLE_CONTRACT);
    setFileName("VintageVault.sol");
    setReport(null);
  };

  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="text-center">
          <div className="smallcaps text-xs text-sepia">The Atelier</div>
          <h1 className="mt-2 font-display text-5xl text-ink ink-shadow md:text-6xl">
            Contract Analyzer
          </h1>
          <p className="mx-auto mt-3 max-w-xl font-serif text-lg text-sepia">
            Submit thy Solidity. Receive an honest account of its flaws,
            penned in red ink.
          </p>
          <Ornament />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          {/* Editor */}
          <div className="paper rounded-sm p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileCode2 className="size-4 text-oxblood" />
                <span className="font-mono text-sm text-ink">{fileName}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => fileInput.current?.click()}
                  className="inline-flex items-center gap-2 rounded-sm border border-ink/40 bg-parchment px-3 py-1.5 text-xs uppercase tracking-wider text-ink transition-colors hover:bg-ink/5"
                >
                  <Upload className="size-3.5" /> Upload .sol
                </button>
                <input
                  ref={fileInput}
                  type="file"
                  accept=".sol,text/plain"
                  hidden
                  onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
                />
                <button
                  onClick={reset}
                  className="inline-flex items-center gap-2 rounded-sm border border-ink/40 bg-parchment px-3 py-1.5 text-xs uppercase tracking-wider text-ink transition-colors hover:bg-ink/5"
                >
                  <RefreshCcw className="size-3.5" /> Sample
                </button>
              </div>
            </div>
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={onDrop}
              className="relative"
            >
              <CodeEditor value={source} onChange={setSource} />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="smallcaps text-[11px] text-sepia">
                ✦ {source.split("\n").length} lines · drag &amp; drop a .sol
                file ✦
              </div>
              <button
                onClick={run}
                disabled={running}
                className="inline-flex items-center gap-2 rounded-sm border border-ink bg-ink px-6 py-2.5 text-xs uppercase tracking-[0.22em] text-parchment shadow-[3px_3px_0_0_var(--oxblood)] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
              >
                <Hammer className="size-3.5" /> {running ? "Analysing…" : "Run Analysis"}
              </button>
            </div>
          </div>

          {/* Summary */}
          <div className="paper rounded-sm p-6">
            {!report ? (
              <EmptyState />
            ) : (
              <SummaryPanel report={report} />
            )}
          </div>
        </div>

        {report && <ReportBody report={report} />}
      </section>
    </PageShell>
  );
}

function CodeEditor({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const lines = value.split("\n");
  return (
    <div className="relative overflow-hidden rounded-sm border border-neon/30 bg-[oklch(0.10_0.02_165)]">
      <div className="grid grid-cols-[auto_1fr]">
        <pre
          aria-hidden
          className="select-none border-r border-neon/15 bg-[oklch(0.08_0.02_165)] px-3 py-3 text-right font-mono text-xs leading-6 text-neon/40"
        >
          {lines.map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </pre>
        <textarea
          spellCheck={false}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-[480px] resize-none bg-transparent px-4 py-3 font-mono text-[13px] leading-6 text-[oklch(0.88_0.18_145)] caret-neon outline-none selection:bg-neon/30"
        />
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="grid h-full place-items-center text-center">
      <div>
        <div className="font-display text-3xl text-ink">Awaiting Submission</div>
        <Ornament />
        <p className="mx-auto max-w-sm font-serif text-sepia">
          Run the analysis to receive a full account of vulnerabilities,
          gas-waste, complexity, and your Smart Contract Quality Score.
        </p>
      </div>
    </div>
  );
}

function SummaryPanel({ report }: { report: AnalysisReport }) {
  const verdict =
    report.sqs >= 85
      ? "Exemplary"
      : report.sqs >= 70
      ? "Honourable"
      : report.sqs >= 50
      ? "Cautionary"
      : "Hazardous";
  return (
    <div>
      <div className="text-center">
        <div className="smallcaps text-[11px] text-sepia">Smart Contract Quality Score</div>
        <div className="mt-1 font-display text-7xl leading-none text-ink">
          {report.sqs}
          <span className="text-3xl text-sepia">/100</span>
        </div>
        <div className="mt-1 smallcaps text-[11px] text-oxblood">Verdict · {verdict}</div>
      </div>
      <Ornament />
      <div className="grid grid-cols-4 gap-2 text-center">
        {Object.entries(report.scoreBreakdown).map(([k, v]) => (
          <div key={k} className="border border-ink/30 p-2">
            <div className="font-display text-xl text-ink">{v}</div>
            <div className="smallcaps text-[10px] text-sepia">{k}</div>
          </div>
        ))}
      </div>
      <Ornament label="✦ Manuscript Metrics ✦" />
      <div className="grid grid-cols-2 gap-2 font-serif text-sm text-ink">
        <Meta k="Lines of Code" v={report.loc} />
        <Meta k="Contracts" v={report.contracts} />
        <Meta k="Functions" v={report.functions} />
        <Meta k="Cyclomatic" v={report.cyclomaticComplexity} />
        <Meta k="Inheritance" v={report.inheritanceDepth} />
        <Meta k="Gas issues" v={report.gasIssues.length} />
      </div>
      <Ornament />
      <div className="grid grid-cols-5 gap-1 text-center">
        {(Object.keys(report.severityCounts) as Severity[]).map((s) => (
          <div
            key={s}
            className="rounded-sm border border-ink/30 p-2"
            style={{ background: `color-mix(in oklab, ${SEVERITY_COLOR[s]} 10%, transparent)` }}
          >
            <div className="font-display text-xl" style={{ color: SEVERITY_COLOR[s] }}>
              {report.severityCounts[s]}
            </div>
            <div className="smallcaps text-[10px] text-sepia">{s}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Meta({ k, v }: { k: string; v: number | string }) {
  return (
    <div className="flex items-baseline justify-between border-b border-dashed border-ink/30 pb-1">
      <span className="smallcaps text-[11px] text-sepia">{k}</span>
      <span className="font-display text-lg text-ink">{v}</span>
    </div>
  );
}

function ReportBody({ report }: { report: AnalysisReport }) {
  const sevData = useMemo(
    () =>
      Object.entries(report.severityCounts)
        .filter(([, v]) => v > 0)
        .map(([name, value]) => ({ name, value })),
    [report],
  );
  const radarData = [
    { axis: "Vuln", v: report.scoreBreakdown.vulnerabilities },
    { axis: "Cplx", v: report.scoreBreakdown.complexity },
    { axis: "Gas", v: report.scoreBreakdown.gas },
    { axis: "Risk", v: report.scoreBreakdown.risk },
  ];

  return (
    <div className="mt-10">
      <Ornament label="✦ The Findings ✦" />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="paper rounded-sm p-5">
          <h3 className="font-display text-xl text-ink">Severity Distribution</h3>
          <div className="ornament-rule my-2 text-xs" />
          <div className="h-56">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={sevData} dataKey="value" innerRadius={45} outerRadius={75} stroke="var(--parchment)">
                  {sevData.map((d) => (
                    <Cell key={d.name} fill={SEVERITY_COLOR[d.name as Severity]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--ink)", borderRadius: 2, fontFamily: "var(--font-serif)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex flex-wrap justify-center gap-2 text-[11px]">
            {sevData.map((d) => (
              <span key={d.name} className="flex items-center gap-1.5 text-sepia">
                <span className="size-2.5 rounded-full" style={{ background: SEVERITY_COLOR[d.name as Severity] }} />
                {d.name} · {d.value}
              </span>
            ))}
          </div>
        </div>

        <div className="paper rounded-sm p-5">
          <h3 className="font-display text-xl text-ink">SQS Composition</h3>
          <div className="ornament-rule my-2 text-xs" />
          <div className="h-56">
            <ResponsiveContainer>
              <RadarChart data={radarData}>
                <PolarGrid stroke="var(--ink)" strokeOpacity={0.2} />
                <PolarAngleAxis dataKey="axis" tick={{ fill: "var(--sepia)", fontFamily: "var(--font-serif)", fontSize: 12 }} />
                <Radar dataKey="v" stroke="var(--oxblood)" fill="var(--oxblood)" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="paper rounded-sm p-5">
          <h3 className="font-display text-xl text-ink">Benchmark</h3>
          <div className="ornament-rule my-2 text-xs" />
          <div className="h-56">
            <ResponsiveContainer>
              <BarChart data={report.benchmark}>
                <XAxis dataKey="tool" tick={{ fill: "var(--sepia)", fontSize: 11 }} axisLine={{ stroke: "var(--ink)" }} />
                <YAxis tick={{ fill: "var(--sepia)", fontSize: 11 }} axisLine={{ stroke: "var(--ink)" }} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--ink)", borderRadius: 2 }} />
                <Bar dataKey="detected" fill="var(--oxblood)" />
                <Bar dataKey="falsePositives" fill="var(--gold)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-1 text-center text-[11px] text-sepia">Detected · False Positives</div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="paper rounded-sm p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-2xl text-ink">Vulnerability Ledger</h3>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-sm border border-ink/40 bg-parchment px-3 py-1.5 text-xs uppercase tracking-wider text-ink transition-colors hover:bg-ink/5"
            >
              <FileDown className="size-3.5" /> Print Report
            </button>
          </div>
          <div className="ornament-rule my-3 text-xs" />
          {report.findings.length === 0 ? (
            <p className="font-serif text-sepia">
              No vulnerabilities detected — a fine and upstanding contract.
            </p>
          ) : (
            <ul className="space-y-4">
              {report.findings.map((f) => (
                <li key={f.id} className="border-l-4 pl-4" style={{ borderColor: SEVERITY_COLOR[f.severity] }}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg text-ink">{f.title}</h4>
                    <div className="flex items-center gap-3 font-mono text-xs">
                      <span
                        className="rounded-sm px-2 py-0.5 text-parchment"
                        style={{ background: SEVERITY_COLOR[f.severity] }}
                      >
                        {f.severity}
                      </span>
                      <span className="text-sepia">Line {f.line}</span>
                    </div>
                  </div>
                  <pre className="mt-2 overflow-x-auto rounded-sm border border-ink/20 bg-parchment-dark/40 p-2 font-mono text-xs text-ink">
{f.snippet || "—"}
                  </pre>
                  <p className="mt-2 font-serif text-[15px] text-sepia">{f.description}</p>
                  <p className="mt-1 font-serif text-[14px] text-ink">
                    <em className="text-oxblood">Remedy.</em> {f.recommendation}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="paper rounded-sm p-6">
          <h3 className="font-display text-2xl text-ink">Gas Efficiency</h3>
          <div className="ornament-rule my-3 text-xs" />
          {report.gasIssues.length === 0 ? (
            <p className="font-serif text-sepia">No gas inefficiencies detected.</p>
          ) : (
            <ul className="space-y-3">
              {report.gasIssues.map((g, i) => (
                <li key={i} className="rounded-sm border border-ink/30 bg-parchment-dark/30 p-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="font-display text-base text-ink">{g.title}</div>
                    <div className="font-mono text-xs text-sepia">L {g.line}</div>
                  </div>
                  <div className="mt-1 font-serif text-sm text-sepia">{g.hint}</div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}