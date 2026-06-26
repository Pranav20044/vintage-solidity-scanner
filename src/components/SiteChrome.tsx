import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/analyze", label: "Analyzer" },
  { to: "/benchmark", label: "Benchmark" },
  { to: "/about", label: "About" },
] as const;

export function SiteHeader() {
  return (
    <header className="border-b border-ink/30 bg-parchment/60 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-5">
        <Link to="/" className="group flex items-center gap-3">
          <SealMark />
          <div className="leading-none">
            <div className="font-display text-2xl tracking-tight text-ink ink-shadow">
              <span className="text-neon">$</span> solidity<span className="text-cyber">.scan</span>
            </div>
            <div className="smallcaps mt-1 text-[10px] text-sepia">
              v2.1.0 · on-chain audit engine
            </div>
          </div>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="smallcaps rounded-sm px-3 py-2 text-xs text-sepia transition-colors hover:bg-ink/5 hover:text-ink"
              activeProps={{
                className:
                  "smallcaps rounded-sm px-3 py-2 text-xs text-ink bg-ink/5 underline underline-offset-[6px] decoration-oxblood/70",
              }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/analyze"
            className="ml-3 inline-flex items-center gap-2 rounded-sm border border-neon/60 bg-neon/10 px-4 py-2 text-xs uppercase tracking-[0.18em] text-neon shadow-[0_0_24px_-6px_var(--neon)] transition-all hover:bg-neon/20 hover:shadow-[0_0_30px_-2px_var(--neon)]"
          >
            ./run_scan
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-ink/30 bg-parchment-dark/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-3">
        <div>
          <div className="font-display text-xl text-ink">
            <span className="text-neon">$</span> solidityscan
          </div>
          <p className="mt-2 max-w-xs text-sm text-sepia">
            Static analysis &amp; quality scoring for EVM smart contracts.
            Built for auditors who think in opcodes.
          </p>
        </div>
        <div>
          <div className="smallcaps text-xs text-sepia">Modules</div>
          <ul className="mt-3 space-y-1 text-sm text-ink">
            <li>Static Analysis Engine</li>
            <li>Quality Scoring (SQS)</li>
            <li>Gas Efficiency Audit</li>
            <li>Benchmark Dashboard</li>
          </ul>
        </div>
        <div>
          <div className="smallcaps text-xs text-sepia">Department</div>
          <ul className="mt-3 space-y-1 text-sm text-ink">
            <li>Dr. D. Y. Patil Institute of Technology</li>
            <li>Computer Engineering · Pimpri</li>
            <li>Guide: Prof. Bharti Sahu</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink/20 py-4 text-center text-xs text-sepia">
        <span className="text-neon">[</span> 0x53434E · built with JetBrains Mono · © 2025 <span className="text-neon">]</span>
      </div>
    </footer>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <ScanlineOverlay />
      <SiteHeader />
      <main className="relative flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

function ScanlineOverlay() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] opacity-[0.07] mix-blend-screen"
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, transparent 0, transparent 2px, var(--neon) 2px, var(--neon) 3px)",
      }}
    />
  );
}

function SealMark() {
  return (
    <div className="relative grid h-11 w-11 place-items-center">
      <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full text-neon drop-shadow-[0_0_8px_var(--neon)]">
        <polygon points="24,3 43,14 43,34 24,45 5,34 5,14" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <polygon points="24,10 37,17.5 37,30.5 24,38 11,30.5 11,17.5" fill="none" stroke="currentColor" strokeOpacity="0.5" strokeWidth="0.8" strokeDasharray="2 2" />
      </svg>
      <span className="font-display text-[10px] font-bold text-neon">{"</>"}</span>
    </div>
  );
}

export function Ornament({ label }: { label?: string }) {
  return (
    <div className="ornament-rule my-6 text-xs">
      <span className="smallcaps text-neon/80">{label ?? "// — — —"}</span>
    </div>
  );
}