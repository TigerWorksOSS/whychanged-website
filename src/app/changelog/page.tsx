import type { Metadata } from "next";
import Link from "next/link";
import ThemeToggle from "@/components/theme-toggle";
import { getReleases, historicalContributors } from "@/lib/releases";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Released changes to the WhyChanged local-first CLI.",
  alternates: { canonical: "/changelog" },
};

function ReleaseNotes({ body }: { body: string }) {
  const lines = body.split("\n");
  const summary = lines.find((line) => line.trim() && !line.trim().startsWith("- ")) ?? "Release notes";
  const bullets = lines.filter((line) => line.trim().startsWith("- "));
  return (
    <>
      <p className="release-summary">{summary.trim()}</p>
      {bullets.length > 0 && <ul>{bullets.map((line, index) => <li key={`${index}-${line}`}>{line.trim().slice(2)}</li>)}</ul>}
      {bullets.length === 0 && lines.slice(1).filter(Boolean).map((line) => <p key={line}>{line}</p>)}
    </>
  );
}

export default async function ChangelogPage() {
  const releases = await getReleases();
  return (
    <main>
      <header className="site-header docs-header"><Link className="wordmark" href="/"><span className="brand-mark" aria-hidden="true"><span /><span /><span /></span><span>why<span>changed</span></span></Link><nav className="site-nav"><Link href="/">Home</Link><Link href="/docs">Docs</Link><a href="https://github.com/TigerWorksOSS/whychanged/releases" target="_blank" rel="noreferrer">All releases ↗</a><ThemeToggle /></nav></header>
      <article className="docs-page changelog-page section-wrap">
        <p className="section-kicker">RELEASE NOTES · WHYCHANGED CLI</p>
        <h1>A record of<br /><em>what changed.</em></h1>
        <p className="docs-intro">Product and release notes, taken from the published WhyChanged releases and repository changelog.</p>
        <div className="release-list">
          {releases.map((release, index) => (
            <section className="release-entry" key={release.tag}>
              <div className="release-meta">
                <span className={index === 0 ? "release-current" : undefined}>{index === 0 && <i />} {index === 0 ? "LATEST RELEASE" : index === releases.length - 1 ? "FIRST RELEASE" : "STABLE RELEASE"}</span>
                {release.publishedAt && <time dateTime={release.publishedAt}>{new Date(release.publishedAt).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric", timeZone: "UTC" }).toUpperCase()}</time>}
              </div>
              <div className="release-content">
                <h2>{release.tag}</h2>
                <ReleaseNotes body={release.body} />
                {historicalContributors[release.tag] && <p className="release-contributors">{release.tag === "v0.1.1" ? "Contributors: " : ""}{historicalContributors[release.tag]}</p>}
                <a className="text-link" href={release.url} target="_blank" rel="noreferrer">Published release ↗</a>
                {index === 0 && <p className="release-contributors">Install this version with <code>brew install TigerWorksOSS/tap/whychanged</code> or <code>cargo install whychanged --locked</code>.</p>}
              </div>
            </section>
          ))}
        </div>
        <div className="docs-source changelog-source">Stable release notes are synchronized from <a href="https://github.com/TigerWorksOSS/whychanged/releases" target="_blank" rel="noreferrer">published GitHub releases</a>. Drafts and prereleases are excluded.</div>
      </article>
      <footer className="site-footer docs-footer"><div className="footer-main"><Link className="wordmark" href="/"><span className="brand-mark brand-mark-small" aria-hidden="true"><span /><span /><span /></span><span>why<span>changed</span></span></Link><p>Useful context for the command that stopped working.</p><div className="footer-social"><a href="https://github.com/TigerWorksOSS/whychanged/discussions">Discussions</a><a href="https://github.com/TigerWorksOSS/whychanged/issues">Issues</a></div></div><div className="footer-bottom"><span>© 2026 TigerWorksOSS · MIT License</span><div><Link href="/">Home</Link><Link href="/docs">Documentation</Link></div><span>Made for the moments between runs.</span></div></footer>
    </main>
  );
}
