import BrandLink from "@/components/brand-link";
import Link from "next/link";

const repo = "https://github.com/TigerWorksOSS/whychanged";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <BrandLink />
        <nav className="footer-social" aria-label="Footer links">
          <Link href="/docs">Docs</Link>
          <Link href="/changelog">Changelog</Link>
          <a href={repo} target="_blank" rel="noreferrer">GitHub</a>
          <a href={`${repo}/stargazers`} target="_blank" rel="noreferrer">Stars</a>
          <a href={`${repo}/releases`} target="_blank" rel="noreferrer">Releases</a>
          <a href={`${repo}/issues`} target="_blank" rel="noreferrer">Issues</a>
          <a href={`${repo}/blob/main/LICENSE`} target="_blank" rel="noreferrer">MIT License</a>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© 2026 TigerWorksOSS</span>
        <span>Made for the moments between runs.</span>
      </div>
    </footer>
  );
}
