"use client";

import { useEffect, useState } from "react";
import type { WindowsMsiAssets } from "@/lib/release-parser";

type LatestRelease = { tag: string; url: string; windowsMsi?: WindowsMsiAssets };

let latestReleaseRequest: Promise<LatestRelease | null> | null = null;

function loadLatestRelease(): Promise<LatestRelease | null> {
  if (!latestReleaseRequest) {
    latestReleaseRequest = fetch("/api/releases")
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data: { releases?: LatestRelease[] }) => data.releases?.[0] ?? null)
      .catch(() => null);
  }
  return latestReleaseRequest;
}

function useLatestRelease(): LatestRelease | null {
  const [release, setRelease] = useState<LatestRelease | null>(null);

  useEffect(() => {
    let active = true;
    loadLatestRelease().then((latest) => {
      if (active) setRelease(latest);
    });
    return () => { active = false; };
  }, []);

  return release;
}

export default function LatestReleaseLink({ variant = "default" }: { variant?: "default" | "compact" }) {
  const release = useLatestRelease();

  return release ? (
    <p className={variant === "compact" ? "latest-release-badge" : "release-contributors"}>
      Latest stable: <a href={release.url} target="_blank" rel="noreferrer">{release.tag} ↗</a>
    </p>
  ) : null;
}

export function WindowsMsiDownload({ variant = "card" }: { variant?: "card" | "inline" }) {
  const release = useLatestRelease();
  const x64 = release?.windowsMsi?.x64;
  const arm64 = release?.windowsMsi?.arm64;
  if (!release || (!x64 && !arm64)) return null;

  const actions = (
    <div className="msi-actions">
      {x64 && (
        <a className="button button-primary" href={x64}>
          Download for Windows (x64) <span aria-hidden="true">↓</span>
        </a>
      )}
      {arm64 && (
        <a className={x64 ? "button button-secondary" : "button button-primary"} href={arm64}>
          Download for Windows (ARM64) <span aria-hidden="true">↓</span>
        </a>
      )}
    </div>
  );

  if (variant === "inline") {
    return (
      <div className="msi-inline">
        <p className="section-kicker">LATEST STABLE · {release.tag}</p>
        {actions}
      </div>
    );
  }

  return (
    <article className="install-card msi-card">
      <div className="install-card-top">
        <span>WINDOWS INSTALLER · {release.tag}</span>
        <span className="install-pip" />
      </div>
      <h3>Windows MSI</h3>
      <p>
        Official Windows Installer for WhyChanged {release.tag}. Adds WhyChanged
        to PATH by default and preserves local history on upgrade or uninstall.
      </p>
      {actions}
      <a href="/docs#windows-msi">
        Windows installation notes <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}
