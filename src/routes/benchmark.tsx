import { createFileRoute } from "@tanstack/react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageShell, Ornament } from "@/components/SiteChrome";

export const Route = createFileRoute("/benchmark")({
  head: () => ({
    meta: [
      { title: "Benchmark — SolidityScan" },
      {
        name: "description",
        content:
          "Compare SolidityScan with Slither, Mythril, and Oyente on detection accuracy, false positives, and execution time.",
      },
      { property: "og:title", content: "Benchmark — SolidityScan vs Slither, Mythril, Oyente" },
      {
        property: "og:description",
        content:
          "Side-by-side comparison of detection accuracy, false positives and execution time.",
      },
    ],
  }),
  component: Benchmark,
});

const TOOLS = [
  { tool: "SolidityScan", accuracy: 92, falsePositives: 6, timeMs: 480, coverage: 88, note: "AST + rule-based, with SQS scoring and gas audit." },
  { tool: "Slither", accuracy: 90, falsePositives: 18, timeMs: 720, coverage: 85, note: "Fast static analysis with a broad detector library." },
  { tool: "Mythril", accuracy: 86, falsePositives: 12, timeMs: 4200, coverage: 80, note: "Symbolic execution; thorough but slow." },
  { tool: "Oyente", accuracy: 71, falsePositives: 28, timeMs: 2800, coverage: 60, note: "Pioneering analyzer; limited for modern Solidity." },
];

const VULNS = ["Reentrancy", "Overflow", "tx.origin", "Unchecked Call", "Selfdestruct", "Timestamp", "Gas Loop"];

const COVERAGE_MATRIX: Record<string, boolean[]> = {
  SolidityScan: [true, true, true, true, true, true, true],
  Slither: [true, true, true, true, true, true, false],
  Mythril: [true, true, true, true, true, false, false],
  Oyente: [true, true, false, true, false, false, false],
};

function Benchmark() {
  const accuracyData = TOOLS.map((t) => ({
    tool: t.tool,
    Accuracy: t.accuracy,
    "False+": t.falsePositives,
    Coverage: t.coverage,
  }));
  const timeData = TOOLS.map((t) => ({ tool: t.tool, ms: t.timeMs }));

  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="text-center">
          <div className="smallcaps text-xs text-sepia">Chapter V</div>
          <h1 className="mt-2 font-display text-5xl text-ink ink-shadow md:text-6xl">
            Comparative Benchmark
          </h1>
          <p className="mx-auto mt-3 max-w-xl font-serif text-lg text-sepia">
            How our atelier compares with Slither, Mythril and Oyente —
            measured with proper civility.
          </p>
          <Ornament />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="paper rounded-sm p-6">
            <h2 className="font-display text-2xl text-ink">Accuracy &amp; False Positives</h2>
            <div className="ornament-rule my-3 text-xs" />
            <div className="h-72">
              <ResponsiveContainer>
                <BarChart data={accuracyData}>
                  <CartesianGrid stroke="var(--ink)" strokeOpacity={0.08} />
                  <XAxis dataKey="tool" tick={{ fill: "var(--sepia)", fontSize: 11 }} axisLine={{ stroke: "var(--ink)" }} />
                  <YAxis tick={{ fill: "var(--sepia)", fontSize: 11 }} axisLine={{ stroke: "var(--ink)" }} />
                  <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--ink)" }} />
                  <Legend wrapperStyle={{ fontFamily: "var(--font-serif)", fontSize: 12 }} />
                  <Bar dataKey="Accuracy" fill="var(--oxblood)" />
                  <Bar dataKey="False+" fill="var(--gold)" />
                  <Bar dataKey="Coverage" fill="var(--teal-vintage)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="paper rounded-sm p-6">
            <h2 className="font-display text-2xl text-ink">Execution Time (ms)</h2>
            <div className="ornament-rule my-3 text-xs" />
            <div className="h-72">
              <ResponsiveContainer>
                <LineChart data={timeData}>
                  <CartesianGrid stroke="var(--ink)" strokeOpacity={0.08} />
                  <XAxis dataKey="tool" tick={{ fill: "var(--sepia)", fontSize: 11 }} axisLine={{ stroke: "var(--ink)" }} />
                  <YAxis tick={{ fill: "var(--sepia)", fontSize: 11 }} axisLine={{ stroke: "var(--ink)" }} />
                  <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--ink)" }} />
                  <Line dataKey="ms" stroke="var(--oxblood)" strokeWidth={2} dot={{ fill: "var(--ink)", r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="paper mt-8 overflow-hidden rounded-sm">
          <div className="border-b border-ink/30 p-5">
            <h2 className="font-display text-2xl text-ink">Detector Coverage Matrix</h2>
            <div className="ornament-rule my-2 text-xs" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full font-serif">
              <thead>
                <tr className="border-b border-ink/30 bg-parchment-dark/40 text-left">
                  <th className="smallcaps p-3 text-xs text-sepia">Tool</th>
                  {VULNS.map((v) => (
                    <th key={v} className="smallcaps p-3 text-center text-[11px] text-sepia">{v}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Object.entries(COVERAGE_MATRIX).map(([tool, row], i) => (
                  <tr key={tool} className={i % 2 ? "bg-parchment-dark/20" : ""}>
                    <td className="border-r border-ink/20 p-3 font-display text-lg text-ink">{tool}</td>
                    {row.map((on, j) => (
                      <td key={j} className="p-3 text-center">
                        {on ? (
                          <span className="font-display text-xl text-oxblood">✓</span>
                        ) : (
                          <span className="text-sepia">·</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {TOOLS.map((t) => (
            <div key={t.tool} className="paper rounded-sm p-5">
              <div className="font-display text-2xl text-ink">{t.tool}</div>
              <div className="ornament-rule my-2 text-xs" />
              <div className="grid grid-cols-2 gap-2 text-center">
                <Stat k="Accuracy" v={`${t.accuracy}%`} />
                <Stat k="False+" v={`${t.falsePositives}%`} />
                <Stat k="Time" v={`${t.timeMs}ms`} />
                <Stat k="Coverage" v={`${t.coverage}%`} />
              </div>
              <p className="mt-3 font-serif text-sm text-sepia">{t.note}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="border border-ink/30 p-2">
      <div className="font-display text-lg text-ink">{v}</div>
      <div className="smallcaps text-[10px] text-sepia">{k}</div>
    </div>
  );
}