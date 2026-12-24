"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "@/components/theme-toggle";

const repo = "https://github.com/TigerWorksOSS/whychanged";

function Mark({ small = false }: { small?: boolean }) {
  return (
    <span className={`brand-mark${small ? " brand-mark-small" : ""}`} aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}

function CopyCommand({ command, label = "Copy" }: { command: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }
  return <button className="copy-button" onClick={copy} type="button" aria-label={`${label} command`}>{copied ? "Copied" : label}</button>;
}

const demoSteps = [
  { title: "01 · Establish a baseline", prompt: "whychanged run -- sh -c 'grep -qx 22 .node-version'", result: "✓  Command succeeded · baseline recorded locally" },
  { title: "02 · Run it again after a change", prompt: "whychanged run -- sh -c 'grep -qx 22 .node-version'", result: "✕  Command failed · comparing with last success" },
  { title: "03 · See what changed", prompt: "whychanged diff", result: "Environment changes\n  .node-version            changed\n\n1 change detected.\nThese changes may be relevant to the failure." },
];

function TerminalDemo() {
  const [step, setStep] = useState(2);
  return (
    <section className="terminal-window" aria-label="Interactive WhyChanged terminal demonstration">
      <div className="terminal-topbar">
        <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
        <span>whychanged · demo</span>
        <span className="terminal-lock" aria-label="Runs locally">LOCAL</span>
      </div>
      <div className="terminal-tabs" role="group" aria-label="Choose a demo step">
        {demoSteps.map((item, index) => <button key={item.title} type="button" aria-pressed={step === index} onClick={() => setStep(index)}>{String(index + 1).padStart(2, "0")}</button>)}
        <span>{demoSteps[step].title}</span>
      </div>
      <div className="terminal-body" aria-live="polite">
        <p className="terminal-comment"># run the same command in the same project</p>
        <p className="terminal-command"><span>$</span> {demoSteps[step].prompt}</p>
        <pre className={step === 2 ? "terminal-output terminal-output-result" : "terminal-output"}>{demoSteps[step].result}</pre>
        <p className="terminal-cursor"><span>$</span> <i /></p>
      </div>
      <div className="terminal-foot"><span><i /> No account. CLI history stays local.</span><span>Illustrative CLI session</span></div>
    </section>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noreferrer">{children}<span aria-hidden="true"> ↗</span></a>;
}

export default function Home() {
  const [navOpen, setNavOpen] = useState(false);
  return (
    <main>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="WhyChanged home"><Mark /><span>why<span>changed</span></span></Link>
        <button className="mobile-menu" type="button" aria-expanded={navOpen} aria-controls="site-nav" onClick={() => setNavOpen(!navOpen)}>{navOpen ? "Close" : "Menu"}</button>
        <nav id="site-nav" className={navOpen ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
          <Link onClick={() => setNavOpen(false)} href="/docs">Docs</Link>
          <Link onClick={() => setNavOpen(false)} href="/changelog">Changelog</Link>
          <ExternalLink href={`${repo}/discussions`}>Discussions</ExternalLink>
          <ThemeToggle />
          <a className="nav-github" href={repo} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <div id="main-content">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> LOCAL FIRST · BUILT FOR THE CLI</div>
            <h1>It worked yesterday.<br /><em>What changed?</em></h1>
            <p className="hero-lede">When a command breaks, compare its environment with the last time it passed. Get useful clues from your terminal, right where you work.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#install">Get started <span aria-hidden="true">↓</span></a>
              <ExternalLink href={`${repo}/releases/latest`}>Latest release</ExternalLink>
            </div>
            <div className="hero-proof"><span className="proof-icon">⌁</span><span>Local history. Selected metadata.<br /><strong>Your command output stays on your machine.</strong></span></div>
          </div>
          <div className="hero-demo"><div className="demo-orbit" aria-hidden="true" /><TerminalDemo /><div className="demo-caption"><span>THE MOMENT BETWEEN “IT PASSED” AND “WHY?”</span><span>01 — 03</span></div></div>
          <div className="hero-bottom"><span>Built for the moments Git can’t explain.</span><span className="scroll-mark" aria-hidden="true">↓</span></div>
        </section>

        <section className="trust-strip" aria-label="Project links">
          <div className="trust-inner">
            <span className="trust-label">OPEN SOURCE · MIT LICENSE</span>
            <div className="repo-badges">
              <ExternalLink href={repo}><Image src="https://img.shields.io/github/stars/TigerWorksOSS/whychanged?style=flat&label=stars" alt="GitHub stars" width={87} height={20} unoptimized /></ExternalLink>
              <ExternalLink href={`${repo}/releases`}><Image src="https://img.shields.io/github/v/release/TigerWorksOSS/whychanged?label=latest%20release" alt="Latest GitHub release" width={123} height={20} unoptimized /></ExternalLink>
              <ExternalLink href={`${repo}/issues`}><Image src="https://img.shields.io/github/issues/TigerWorksOSS/whychanged?label=open%20issues" alt="Open GitHub issues" width={110} height={20} unoptimized /></ExternalLink>
              <ExternalLink href={`${repo}/discussions`}>Discussions</ExternalLink>
            </div>
          </div>
        </section>

        <section className="section-wrap intro-section">
          <div className="section-kicker">01 / THE GAP</div>
          <div className="intro-grid"><h2>Same code.<br /><em>Different conditions.</em></h2><div><p className="section-lede">A clean Git status can’t tell you your Node version changed, a lockfile moved, or another terminal picked up a different Python.</p><p>WhyChanged keeps a local baseline for commands you choose to track. When one fails, it compares selected project and runtime metadata with the last successful run of that command in that project directory.</p><a className="text-link" href="/docs">See how it works <span aria-hidden="true">↗</span></a></div></div>
          <div className="demo-image-wrap"><Image src="/terminal-demo.gif" alt="WhyChanged terminal demo: a tracked command succeeds, a project version file changes, and the later comparison reports that file" width={1100} height={620} unoptimized className="demo-image" /><div className="image-note"><span>REAL OUTPUT · FROM THE PROJECT README</span><span>NO MOCKED BENCHMARKS</span></div></div>
        </section>

        <section className="features-section">
          <div className="section-wrap"><div className="section-kicker">02 / WHAT IT DOES</div><div className="features-heading"><h2>A little context<br /><em>goes a long way.</em></h2><p>Small, focused signals around the command you care about. Stored locally, ready when the next run fails.</p></div>
            <div className="feature-grid">
              <article className="feature-card"><span className="feature-index">01</span><div className="feature-icon">↗</div><h3>Compare runs</h3><p>Pair a failed command with its latest successful run in the same project and working directory.</p><code>whychanged diff</code></article>
              <article className="feature-card"><span className="feature-index">02</span><div className="feature-icon">⌘</div><h3>See the environment</h3><p>Review selected tool versions, project files, Git context, and configured environment settings.</p><code>whychanged status</code></article>
              <article className="feature-card"><span className="feature-index">03</span><div className="feature-icon">◉</div><h3>Stay in your shell</h3><p>Track explicit commands from any shell, or opt in to simple allowlisted commands in Zsh and Fish.</p><code>whychanged enable</code></article>
              <article className="feature-card"><span className="feature-index">04</span><div className="feature-icon">⌁</div><h3>Keep it yours</h3><p>Run history lives in local SQLite. Command output, raw arguments, and environment values are not stored.</p><code>no account · no telemetry</code></article>
            </div>
          </div>
        </section>

        <section id="install" className="section-wrap install-section">
          <div className="section-kicker">03 / INSTALLATION</div>
          <div className="install-head"><h2>In your terminal<br /><em>in a minute.</em></h2><p>Choose a supported install path. The Homebrew bottle is available for macOS and Linux; Cargo builds from source.</p></div>
          <div className="install-grid">
            <article className="install-card"><div className="install-card-top"><span>01 / RECOMMENDED</span><span className="install-pip" /></div><h3>Homebrew</h3><p>Prebuilt releases for macOS and supported Linux systems.</p><div className="code-block"><code>brew install TigerWorksOSS/tap/whychanged</code><CopyCommand command="brew install TigerWorksOSS/tap/whychanged" /></div><div className="code-block"><code>whychanged --version</code><CopyCommand command="whychanged --version" /></div><a href="/docs#homebrew">Installation notes <span aria-hidden="true">↗</span></a></article>
            <article className="install-card"><div className="install-card-top"><span>02 / BUILD LOCALLY</span><span className="install-pip" /></div><h3>Cargo</h3><p>Install the published crate. Requires Rust 1.85 or newer and a C compiler.</p><div className="code-block"><code>cargo install whychanged --locked</code><CopyCommand command="cargo install whychanged --locked" /></div><div className="code-block"><code>whychanged --version</code><CopyCommand command="whychanged --version" /></div><a href="/docs#cargo">Requirements and details <span aria-hidden="true">↗</span></a></article>
          </div>
          <div className="quickstart"><div className="quickstart-title"><span>THEN, WRAP A COMMAND</span><span>QUICK START</span></div><div className="quickstart-code"><pre><span className="code-muted"># in the project you want to track</span>{"\n"}<span className="code-green">whychanged init</span>{"\n"}<span className="code-green">whychanged run -- cargo test</span></pre><CopyCommand command="whychanged init\nwhychanged run -- cargo test" /></div><p>Run it again after it fails. Then inspect the comparison with <code>whychanged diff</code>.</p></div>
        </section>

        <section className="workflow-section"><div className="section-wrap"><div className="section-kicker">04 / A SMALLER DEBUGGING LOOP</div><div className="workflow-heading"><h2>Remember the good run.<br /><em>Compare the bad one.</em></h2><ExternalLink href={`${repo}/blob/main/README.md`}>Read the full README</ExternalLink></div><div className="steps-grid"><article><span>01</span><h3>Initialize once</h3><p>Create a local WhyChanged project marker where you’re working.</p><code>$ whychanged init</code></article><article><span>02</span><h3>Track what matters</h3><p>Wrap a passing test, build, or script while its current conditions are known.</p><code>$ whychanged run -- npm run build</code></article><article><span>03</span><h3>Follow the clues</h3><p>When that invocation fails, inspect the changes from its successful baseline.</p><code>$ whychanged diff</code></article></div></div></section>

        <section className="closing-cta section-wrap"><Mark /><div><p className="section-kicker">A LOCAL-FIRST DEBUGGING TOOL</p><h2>Next time it breaks,<br /><em>know where to look.</em></h2></div><a className="button button-primary" href="#install">Install WhyChanged <span aria-hidden="true">↗</span></a></section>
      </div>
      <footer className="site-footer"><div className="footer-main"><Link className="wordmark" href="/"><Mark small /><span>why<span>changed</span></span></Link><p>Useful context for the command that stopped working.</p><div className="footer-social"><ExternalLink href={repo}>GitHub</ExternalLink><ExternalLink href={`${repo}/discussions`}>Discussions</ExternalLink><ExternalLink href={`${repo}/issues`}>Issues</ExternalLink></div></div><div className="footer-bottom"><span>© 2026 TigerWorksOSS · MIT License</span><div><Link href="/docs">Documentation</Link><Link href="/changelog">Changelog</Link><ExternalLink href={`${repo}/releases`}>Releases</ExternalLink></div><span>Made for the moments between runs.</span></div></footer>
    </main>
  );
}
