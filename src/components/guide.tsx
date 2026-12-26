import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import ThemeToggle from "@/components/theme-toggle";
import { guidePath, guides, guideVersion, type GuideSlug } from "@/lib/guides";

export function guideMetadata(slug: GuideSlug): Metadata {
  const { title, description } = guides[slug];
  const url = guidePath(slug);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: ["/og.svg"] },
    twitter: { card: "summary_large_image", title, description, images: ["/og.svg"] },
  };
}

export function GuideLinks({ current }: { current?: GuideSlug }) {
  return Object.entries(guides).map(([slug, guide]) => (
    <Link key={slug} href={guidePath(slug)} aria-current={slug === current ? "page" : undefined}>
      {guide.title}
    </Link>
  ));
}

export function Snippet({ children }: { children: string }) {
  return <pre><code>{children}</code></pre>;
}

export default function Guide({ slug, children }: { slug: GuideSlug; children: ReactNode }) {
  const { title, description } = guides[slug];
  return (
    <main>
      <header className="site-header docs-header">
        <Link className="wordmark" href="/">
          <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
          <span>why<span>changed</span></span>
        </Link>
        <nav className="site-nav" aria-label="Site navigation">
          <Link href="/docs">Docs</Link>
          <Link href="/changelog">Changelog</Link>
          <a href="https://github.com/TigerWorksOSS/whychanged">GitHub ↗</a>
          <ThemeToggle />
        </nav>
      </header>
      <article className="docs-page section-wrap">
        <p className="section-kicker">USAGE GUIDE · {guideVersion}</p>
        <h1>{title}</h1>
        <p className="docs-intro">{description}</p>
        <div className="docs-layout">
          <nav className="docs-toc guide-nav" aria-label="Documentation guides">
            <Link href="/docs">Documentation</Link>
            <Link href="/docs#install">Install WhyChanged</Link>
            <GuideLinks current={slug} />
          </nav>
          <div className="docs-content">
            {children}
            <p className="docs-source">
              Examples verified with <a href={`https://github.com/TigerWorksOSS/whychanged/releases/tag/${guideVersion}`}>WhyChanged {guideVersion}</a>.
            </p>
          </div>
        </div>
      </article>
    </main>
  );
}
