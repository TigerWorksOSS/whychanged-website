import BrandLink from "@/components/brand-link";
import type { Metadata } from "next";
import Link from "next/link";
import { GuideLinks } from "@/components/guide";
import { guideVersion } from "@/lib/guides";
import ThemeToggle from "@/components/theme-toggle";
import { WindowsMsiDownload } from "@/components/latest-release";

export const metadata: Metadata = {
  title: "Documentation",
  description: "Install and use WhyChanged to compare a failing command with its last successful run.",
  alternates: { canonical: "/docs" },
};

export default function DocsPage() {
  return (
    <main>
      <header className="site-header docs-header"><BrandLink /><nav className="site-nav"><Link href="/">Home</Link><Link href="/changelog">Changelog</Link><a href="https://github.com/TigerWorksOSS/whychanged" target="_blank" rel="noreferrer">GitHub ↗</a><ThemeToggle /></nav></header>
      <article className="docs-page section-wrap">
        <p className="section-kicker">DOCUMENTATION · {guideVersion}</p>
        <h1>Start with the<br /><em>last good run.</em></h1>
        <p className="docs-intro">WhyChanged is a local-first command-line tool for comparing a failed command with its last successful run. It reports selected changes in your project and environment as useful leads to investigate.</p>
        <div className="docs-layout"><aside className="docs-toc"><span>ON THIS PAGE</span><a href="#guides">Usage guides</a><a href="#install">Install</a><a href="#quick-start">Quick start</a><a href="#tui">Beta TUI</a><a href="#commands">Commands</a><a href="#shell-tracking">Automatic tracking</a><a href="#privacy">Privacy and storage</a></aside><div className="docs-content">
          <section id="guides">
            <h2>Usage guides</h2>
            <nav className="guide-links" aria-label="Usage guides"><GuideLinks /></nav>
          </section>
          <section id="install"><p className="section-kicker">01 / INSTALL</p><h2>Install WhyChanged</h2><h3 id="windows-msi">Windows Installer (MSI)</h3>
          <p>Download the <code>windows-x86_64</code> MSI for 64-bit Intel/AMD Windows (x64) or <code>windows-aarch64</code> for Windows on ARM64 from the <a href="https://github.com/TigerWorksOSS/whychanged/releases/latest" target="_blank" rel="noreferrer">latest stable release</a>.</p>
          <WindowsMsiDownload variant="inline" />
          <p>Run the MSI and follow the Windows Installer wizard. It installs per-machine to <code>C:\Program Files\WhyChanged\</code> by default, registers WhyChanged in Installed Apps, and adds the install directory to the system <code>PATH</code>. Use Custom setup to choose another folder or turn <code>PATH</code> integration off. <code>PATH</code> updates apply to terminals opened after installation.</p>
          <pre><code>{`whychanged --version
whychanged tui`}</code></pre>
          <p>Run <code>whychanged --version</code> in a new terminal to verify the install, or <code>whychanged tui</code> in an interactive terminal to browse recorded projects and snapshots.</p>
          <p>To upgrade, run the newer MSI for the same architecture; Windows Installer preserves your custom folder and feature choices and blocks downgrades. To switch between x64 and ARM64, uninstall the existing MSI first. Use Windows Installer maintenance to repair the installed version. See the <a href={`https://github.com/TigerWorksOSS/whychanged/blob/${guideVersion}/docs/windows-installation.md`}>MSI guide</a> for silent setup and troubleshooting. Uninstall from <strong>Settings → Apps → Installed apps</strong>. Per-user history (<code>%APPDATA%\WhyChanged</code> or <code>WHICHANGED_DATA_DIR</code>) and project <code>.whychanged</code> configuration are preserved across installs, upgrades, and uninstallation.</p>
          <p>Initial MSI builds are unsigned, so Windows SmartScreen may show a publisher warning. Download only from the official GitHub release and verify the MSI’s SHA-256 digest against its adjacent <code>.sha256</code> checksum file.</p>
          <h3 id="scoop">Scoop for Windows x64</h3>
          <p>In PowerShell with Scoop and Git installed, add the official TigerWorksOSS bucket and install WhyChanged.</p>
          <pre><code>{`scoop bucket add tigerworksoss https://github.com/TigerWorksOSS/scoop-bucket
scoop install tigerworksoss/whychanged
whychanged --version`}</code></pre>
          <h4>Upgrade</h4>
          <pre><code>{`scoop update
scoop update whychanged`}</code></pre>
          <h4>Uninstall</h4>
          <pre><code>scoop uninstall whychanged</code></pre>
          <p>Scoop preserves local run history during upgrades and uninstallation.</p>
          <h3 id="homebrew">Homebrew</h3><p>On macOS or Linux, install from the TigerWorksOSS tap. Prebuilt archives cover Apple Silicon and Intel macOS, plus ARM64 and x86-64 Linux with glibc 2.39 or newer.</p><pre><code>brew install TigerWorksOSS/tap/whychanged{`\n`}whychanged --version</code></pre><h3 id="cargo">Cargo</h3><p>On Windows, macOS, or Linux, install from crates.io. This builds locally and requires Rust 1.85 or newer and a C compiler.</p><pre><code>cargo install whychanged --locked{`\n`}whychanged --version</code></pre><p>Windows x86-64 also has a ZIP archive in the <a href="https://github.com/TigerWorksOSS/whychanged/releases/latest" target="_blank" rel="noreferrer">latest release</a>. Windows batch-file argument handling is outside the verified usage described by the project.</p></section>
          <section id="quick-start"><p className="section-kicker">02 / QUICK START</p><h2>Track a command</h2><p>Start in the project directory you want to track. Establish a baseline while the command succeeds, then repeat the same invocation from the same directory when it fails.</p><pre><code>whychanged init{`\n`}whychanged run -- cargo test{`\n`}# after the same command fails:{`\n`}whychanged diff</code></pre><p><code>run</code> passes arguments directly to the child, leaves its output visible, and returns the child’s exit status. If tracking fails, WhyChanged still launches the command.</p></section>
          <section id="tui">
            <h2>Browse history in the beta TUI</h2>
            <p>Run <code>whychanged tui</code> in an interactive terminal. On first launch, use Tab or the arrows to select Continue and press Enter. Esc exits. WhyChanged remembers acceptance locally. If history is empty, record a command in another terminal and press <kbd>r</kbd> to refresh.</p>
            <p>Press <kbd>p</kbd> to select a project. Use 1, 2 or 3 for overview, history or the duration timeline. Search with /, toggle failures with f and press Enter to inspect a snapshot. Compare with the previous matching success using c, or pin a baseline with b before selecting another run. Press ? for help and q to quit.</p>
            <p>Press <kbd>l</kbd> to choose a language or restore the system default. Missing messages use English. <a href="https://crowdin.com/project/whychanged">Contribute on Crowdin</a>. An hourly job proposes approved translations for review.</p>
            <p>The browser reads up to 10,000 recent summaries per project. It does not run commands or perform update checks. For scripts, use <code>whychanged timeline --json</code>.</p>
          </section>
          <section id="commands"><p className="section-kicker">03 / CLI REFERENCE</p><h2>Commands</h2><div className="docs-table"><div><code>whychanged init</code><span>Initialize tracking in the current project.</span></div><div><code>whychanged run -- &lt;command&gt;</code><span>Run and record the command.</span></div><div><code>whychanged status</code><span>Show tracking state and latest execution.</span></div><div><code>whychanged diff</code><span>Compare the latest failed execution with its successful baseline.</span></div><div><code>whychanged timeline</code><span>List recent tracked executions.</span></div><div><code>whychanged compare &lt;BEFORE_ID&gt; &lt;AFTER_ID&gt;</code><span>Compare retained runs across projects or worktrees.</span></div><div><code>whychanged show &lt;RUN_ID&gt;</code><span>Inspect a retained run and its snapshot.</span></div><div><code>whychanged doctor</code><span>Check storage, project setup, and relevant runtimes.</span></div><div><code>whychanged enable / disable</code><span>Turn per-project automatic tracking on or off.</span></div><div><code>whychanged shell init &lt;zsh|fish&gt;</code><span>Print interactive shell setup code.</span></div></div><p><code>status</code>, <code>diff</code>, <code>timeline</code>, <code>show</code>, and <code>doctor</code> support <code>--json</code>. Timeline accepts command, result, change, and inclusive UTC date filters; it defaults to 20 entries and caps the limit at 100.</p></section>
          <section id="shell-tracking"><p className="section-kicker">04 / AUTOMATIC TRACKING</p><h2>Optional shell hooks</h2><p>Interactive Zsh and Fish hooks are opt-in and configured per project. Initialize the project and enable tracking, then add the generated setup to the current shell or your startup file.</p><pre><code>whychanged init{`\n`}whychanged enable{`\n`}# Zsh{`\n`}eval &quot;$(whychanged shell init zsh)&quot;</code></pre><p>Fish uses <code>whychanged shell init fish | source</code>. Hooks only track simple allowlisted commands; they skip pipelines, compound commands, and multiline input. Use the explicit <code>whychanged run -- …</code> wrapper for direct tracking. <code>whychanged-doctor</code> checks hook registration from the same interactive shell.</p></section>
          <section id="privacy"><p className="section-kicker">05 / LOCAL STORAGE</p><h2>What gets recorded</h2><p>Run history is stored in local SQLite. By default, retention is 1,000 runs per project, 50,000 total, and 365 days. Project snapshots fingerprint common root-level manifests, lockfiles, and tool-version files. Project markers select runtime probes. See the usage guides for ecosystem-specific inputs.</p><p>Raw command text, arguments, environment values other than bounded PATH metadata, file contents, and command output are not stored. Paths, Git refs, versions, and other metadata can still be sensitive. See the project’s <Link href="/docs/privacy-security">security and privacy details</Link>.</p><pre><code># optional history location and retention{`\n`}export WHICHANGED_DATA_DIR=&quot;$HOME/.local/share/whychanged&quot;{`\n`}export WHICHANGED_RETENTION_DAYS=365</code></pre><p>Other supported settings include <code>WHICHANGED_MAX_EXECUTIONS</code>, <code>WHICHANGED_MAX_TOTAL_EXECUTIONS</code>, and <code>WHICHANGED_RUNTIMES</code>. See the <a href={`https://github.com/TigerWorksOSS/whychanged/blob/${guideVersion}/docs/architecture.md`} target="_blank" rel="noreferrer">architecture notes</a> and <a href={`https://github.com/TigerWorksOSS/whychanged/blob/${guideVersion}/docs/performance.md`} target="_blank" rel="noreferrer">local performance measurements</a>.</p></section>
          <p className="docs-source">Docs follow the <a href={`https://github.com/TigerWorksOSS/whychanged/blob/${guideVersion}/README.md`} target="_blank" rel="noreferrer">repository README</a> and CLI in release {guideVersion}. <Link href="/changelog">Read the changelog →</Link></p>
        </div></div>
      </article>
      <footer className="site-footer docs-footer"><div className="footer-main"><BrandLink /><p>Useful context for the command that stopped working.</p><div className="footer-social"><a href="https://github.com/TigerWorksOSS/whychanged/discussions">Discussions</a><a href="https://github.com/TigerWorksOSS/whychanged/issues">Issues</a></div></div><div className="footer-bottom"><span>© 2026 TigerWorksOSS · MIT License</span><div><Link href="/">Home</Link><Link href="/changelog">Changelog</Link></div><span>Made for the moments between runs.</span></div></footer>
    </main>
  );
}
