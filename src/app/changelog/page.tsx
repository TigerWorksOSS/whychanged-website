import type { Metadata } from "next";
import Link from "next/link";
import ThemeToggle from "@/components/theme-toggle";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Released changes to the WhyChanged local-first CLI.",
  alternates: { canonical: "/changelog" },
};

export default function ChangelogPage() {
  return (
    <main>
      <header className="site-header docs-header"><Link className="wordmark" href="/"><span className="brand-mark" aria-hidden="true"><span /><span /><span /></span><span>why<span>changed</span></span></Link><nav className="site-nav"><Link href="/">Home</Link><Link href="/docs">Docs</Link><a href="https://github.com/TigerWorksOSS/whychanged/releases" target="_blank" rel="noreferrer">All releases ↗</a><ThemeToggle /></nav></header>
      <article className="docs-page changelog-page section-wrap">
        <p className="section-kicker">RELEASE NOTES · WHYCHANGED CLI</p>
        <h1>A record of<br /><em>what changed.</em></h1>
        <p className="docs-intro">Product and release notes, taken from the published WhyChanged releases and repository changelog.</p>
        <div className="release-list">
          <section className="release-entry"><div className="release-meta"><span className="release-current"><i /> LATEST RELEASE</span><time dateTime="2026-12-23">DEC 23, 2026</time></div><div className="release-content"><h2>v0.1.1</h2><p className="release-summary">Fixes and improvements</p><ul><li>Detect repeated edits to already-dirty tracked files and include untracked file contents in working-tree snapshots.</li><li>Preserve tracked fingerprints when untracked enumeration is incomplete, with bounded probes isolated from Git FSMonitor.</li><li>Improve Zsh tracking for path-qualified commands and repeated spaces.</li><li>Expand cross-platform and shell integration test coverage.</li><li>Preserve compatibility with v0.1.0 snapshots.</li></ul><p className="release-contributors">Contributors: TakkyTiggerTTT, TiggerTakkyTTT.</p><a className="text-link" href="https://github.com/TigerWorksOSS/whychanged/releases/tag/v0.1.1" target="_blank" rel="noreferrer">Published release ↗</a></div></section>
          <section className="release-entry"><div className="release-meta"><span>FIRST RELEASE</span><time dateTime="2026-12-21">DEC 21, 2026</time></div><div className="release-content"><h2>v0.1.0</h2><p className="release-summary">Initial release</p><ul><li>Initial local-first CLI for explicit command tracking and historical comparison.</li><li>Project-aware environment snapshots, local SQLite history, diagnostic commands, and JSON output.</li><li>Opt-in automatic tracking for interactive Zsh and Fish shells, configured per project.</li><li>Privacy protections keep raw command text, arguments, environment values, file contents, shell history, and output out of stored history.</li></ul><p className="release-contributors">The release documents limits for Linux glibc versions, shell syntax, and Windows batch-file argument handling.</p><a className="text-link" href="https://github.com/TigerWorksOSS/whychanged/releases/tag/v0.1.0" target="_blank" rel="noreferrer">Published release ↗</a></div></section>
        </div>
        <div className="docs-source changelog-source">Release notes are current through <a href="https://github.com/TigerWorksOSS/whychanged/releases/latest" target="_blank" rel="noreferrer">v0.1.1</a>. Follow the repository for future changes.</div>
      </article>
      <footer className="site-footer docs-footer"><div className="footer-main"><Link className="wordmark" href="/"><span className="brand-mark brand-mark-small" aria-hidden="true"><span /><span /><span /></span><span>why<span>changed</span></span></Link><p>Useful context for the command that stopped working.</p><div className="footer-social"><a href="https://github.com/TigerWorksOSS/whychanged/discussions">Discussions</a><a href="https://github.com/TigerWorksOSS/whychanged/issues">Issues</a></div></div><div className="footer-bottom"><span>© 2026 TigerWorksOSS · MIT License</span><div><Link href="/">Home</Link><Link href="/docs">Documentation</Link></div><span>Made for the moments between runs.</span></div></footer>
    </main>
  );
}
