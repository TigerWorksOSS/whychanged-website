"use client";

import TerminalDemo from "@/components/terminal-demo";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "@/components/theme-toggle";
import LatestReleaseLink from "@/components/latest-release";

const repo = "https://github.com/TigerWorksOSS/whychanged";

function Mark({ small = false }: { small?: boolean }) {
  return (
    <span
      className={`brand-mark${small ? " brand-mark-small" : ""}`}
      aria-hidden="true"
    >
      <span />
      <span />
      <span />
    </span>
  );
}

function CopyCommand({
  command,
  label = "Copy",
}: {
  command: string;
  label?: string;
}) {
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
  return (
    <button
      className="copy-button"
      onClick={copy}
      type="button"
      aria-label={`${label} command`}
    >
      {copied ? "Copied" : label}
    </button>
  );
}

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
      <span aria-hidden="true"> ↗</span>
    </a>
  );
}

export default function Home() {
  const [navOpen, setNavOpen] = useState(false);
  return (
    <main>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="WhyChanged home">
          <Mark />
          <span>
            why<span>changed</span>
          </span>
        </Link>
        <button
          className="mobile-menu"
          type="button"
          aria-expanded={navOpen}
          aria-controls="site-nav"
          onClick={() => setNavOpen(!navOpen)}
        >
          {navOpen ? "Close" : "Menu"}
        </button>
        <nav
          id="site-nav"
          className={navOpen ? "site-nav is-open" : "site-nav"}
          aria-label="Main navigation"
        >
          <Link onClick={() => setNavOpen(false)} href="/docs">
            Docs
          </Link>
          <Link onClick={() => setNavOpen(false)} href="/changelog">
            Changelog
          </Link>
          <ExternalLink href={`${repo}/discussions`}>Discussions</ExternalLink>
          <ThemeToggle />
          <a
            className="nav-github"
            href={repo}
            target="_blank"
            rel="noreferrer"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <div id="main-content">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <h1>
              It worked
              <br />
              yesterday.
              <br />
              <em>What changed?</em>
            </h1>
            <p className="hero-lede">
              WhyChanged compares a failed command with its last successful run.
              See which files, tools, and environment settings changed, right in
              your terminal.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#install">
                Install WhyChanged <span aria-hidden="true">↓</span>
              </a>
              <Link href="/docs">Read the docs →</Link>
            </div>
          </div>
          <TerminalDemo />
        </section>
        <section className="trust-strip" aria-label="Project links">
          <div className="trust-inner">
            <span className="trust-label">OPEN SOURCE · MIT LICENSE</span>
            <div className="repo-badges">
              <ExternalLink href={repo + "/stargazers"}>
                GitHub stars
              </ExternalLink>
              <ExternalLink href={repo + "/releases"}>Releases</ExternalLink>
              <ExternalLink href={repo + "/issues"}>Issues</ExternalLink>
            </div>
          </div>
        </section>

        <section className="section-wrap intro-section">
          <div className="intro-grid">
            <h2>
              Git says clean.
              <br />
              <em>The build fails.</em>
            </h2>
            <div>
              <p className="section-lede">
                A different Node version can break a build without changing a
                single tracked file. Wrap your build command with WhyChanged to
                record a local baseline while it still works.
              </p>
              <Link className="text-link" href="/docs">
                How comparisons work →
              </Link>
            </div>
          </div>
          <div className="demo-image-wrap">
            <Image
              src="/terminal-demo.gif"
              alt="WhyChanged terminal demo: a tracked command succeeds, a project version file changes, and the later comparison reports that file"
              width={1100}
              height={620}
              unoptimized
              className="demo-image"
            />
          </div>
        </section>

        <section className="features-section">
          <div className="section-wrap">
            <div className="features-heading">
              <h2>Inside the CLI</h2>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <span className="feature-index">01</span>
                <h3>Compare runs</h3>
                <p>
                  Pair a failed command with its latest successful run in the
                  same project and working directory.
                </p>
                <code>whychanged diff</code>
              </article>
              <article className="feature-card">
                <span className="feature-index">02</span>
                <h3>See the environment</h3>
                <p>
                  Review selected tool versions, project files, Git context, and
                  configured environment settings.
                </p>
                <code>whychanged status</code>
              </article>
              <article className="feature-card">
                <span className="feature-index">03</span>
                <h3>Stay in your shell</h3>
                <p>
                  Track explicit commands from any shell, or opt in to simple
                  allowlisted commands in Zsh and Fish.
                </p>
                <code>whychanged enable</code>
              </article>
              <article className="feature-card">
                <span className="feature-index">04</span>
                <h3>Keep it yours</h3>
                <p>
                  Run history lives in local SQLite. Command output, raw
                  arguments, and environment values are not stored.
                </p>
                <code>no account · no telemetry</code>
              </article>
            </div>
          </div>
        </section>

        <section id="install" className="section-wrap install-section">
          <div className="install-head">
            <h2>Install WhyChanged</h2>
            <LatestReleaseLink />
          </div>
          <div className="install-grid">
            <article className="install-card">
              <div className="install-card-top">
                <span>01 / RECOMMENDED</span>
                <span className="install-pip" />
              </div>
              <h3>Homebrew</h3>
              <p>Prebuilt releases for macOS and supported Linux systems.</p>
              <div className="code-block">
                <code>brew install TigerWorksOSS/tap/whychanged</code>
                <CopyCommand command="brew install TigerWorksOSS/tap/whychanged" />
              </div>
              <div className="code-block">
                <code>whychanged --version</code>
                <CopyCommand command="whychanged --version" />
              </div>
              <a href="/docs#homebrew">
                Installation notes <span aria-hidden="true">↗</span>
              </a>
            </article>
            <article className="install-card">
              <div className="install-card-top">
                <span>02 / BUILD LOCALLY</span>
                <span className="install-pip" />
              </div>
              <h3>Cargo</h3>
              <p>
                Install the published crate. Requires Rust 1.85 or newer and a C
                compiler.
              </p>
              <div className="code-block">
                <code>cargo install whychanged --locked</code>
                <CopyCommand command="cargo install whychanged --locked" />
              </div>
              <div className="code-block">
                <code>whychanged --version</code>
                <CopyCommand command="whychanged --version" />
              </div>
              <a href="/docs#cargo">
                Requirements and details <span aria-hidden="true">↗</span>
              </a>
            </article>
          </div>
          <p>On Windows x64, <a href="/docs#scoop">install WhyChanged with Scoop</a>.</p>
          <div className="quickstart">
            <div className="quickstart-title">
              <span>THEN, WRAP A COMMAND</span>
              <span>QUICK START</span>
            </div>
            <div className="quickstart-code">
              <pre>
                <span className="code-muted">
                  # in the project you want to track
                </span>
                {"\n"}
                <span className="code-green">whychanged init</span>
                {"\n"}
                <span className="code-green">whychanged run -- cargo test</span>
              </pre>
              <CopyCommand command="whychanged init\nwhychanged run -- cargo test" />
            </div>
            <p>
              If a later run fails, inspect the comparison with{" "}
              <code>whychanged diff</code>.
            </p>
          </div>
        </section>
      </div>
      <footer className="site-footer">
        <div className="footer-main">
          <Link className="wordmark" href="/">
            <Mark small />
            WhyChanged
          </Link>
          <div className="footer-social">
            <Link href="/docs">Docs</Link>
            <Link href="/changelog">Changelog</Link>
            <ExternalLink href={repo}>GitHub</ExternalLink>
          </div>
        </div>
      </footer>
    </main>
  );
}
