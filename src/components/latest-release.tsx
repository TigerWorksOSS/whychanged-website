"use client";

import { useEffect, useState } from "react";

type LatestRelease = { tag: string; url: string };

export default function LatestReleaseLink() {
  const [release, setRelease] = useState<LatestRelease | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/releases")
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data: { releases?: LatestRelease[] }) => {
        if (active && data.releases?.[0]) setRelease(data.releases[0]);
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  return release ? (
    <p className="release-contributors">
      Latest stable: <a href={release.url} target="_blank" rel="noreferrer">{release.tag} ↗</a>
    </p>
  ) : null;
}
