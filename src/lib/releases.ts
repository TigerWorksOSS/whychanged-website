import { cacheLife, cacheTag } from "next/cache";
import { normalizeStableReleases, type Release } from "@/lib/release-parser";

const releasesUrl =
  "https://api.github.com/repos/TigerWorksOSS/whychanged/releases?per_page=100";
export const releasesCacheTag = "github-releases";

export async function fetchStableReleases(): Promise<Release[]> {
  const response = await fetch(releasesUrl, {
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "WhyChanged-Website",
    },
    next: { revalidate: 3600, tags: [releasesCacheTag] },
  });
  if (!response.ok) throw new Error(`GitHub releases API returned ${response.status}`);
  return normalizeStableReleases(await response.json());
}

export const historicalReleases: Release[] = [
  {
    tag: "v0.1.1",
    title: "v0.1.1",
    body: "Fixes and improvements\n\n- Detect repeated edits to already-dirty tracked files and include untracked file contents in working-tree snapshots.\n- Preserve tracked fingerprints when untracked enumeration is incomplete, with bounded probes isolated from Git FSMonitor.\n- Improve Zsh tracking for path-qualified commands and repeated spaces.\n- Expand cross-platform and shell integration test coverage.\n- Preserve compatibility with v0.1.0 snapshots.",
    url: "https://github.com/TigerWorksOSS/whychanged/releases/tag/v0.1.1",
    publishedAt: "2026-12-23T00:00:00Z",
  },
  {
    tag: "v0.1.0",
    title: "v0.1.0",
    body: "Initial release\n\n- Initial local-first CLI for explicit command tracking and historical comparison.\n- Project-aware environment snapshots, local SQLite history, diagnostic commands, and JSON output.\n- Opt-in automatic tracking for interactive Zsh and Fish shells, configured per project.\n- Privacy protections keep raw command text, arguments, environment values, file contents, shell history, and output out of stored history.",
    url: "https://github.com/TigerWorksOSS/whychanged/releases/tag/v0.1.0",
    publishedAt: "2026-12-21T00:00:00Z",
  },
];

export const historicalContributors: Record<string, string> = {
  "v0.1.1": "TakkyTiggerTTT, TiggerTakkyTTT.",
  "v0.1.0": "The release documents limits for Linux glibc versions, shell syntax, and Windows batch-file argument handling.",
};

export async function getReleases(): Promise<Release[]> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 3600, expire: 86400 });
  cacheTag(releasesCacheTag);
  try {
    const current = await fetchStableReleases();
    const currentTags = new Set(current.map((release) => release.tag));
    return [...current, ...historicalReleases.filter((release) => !currentTags.has(release.tag))]
      .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
  } catch (error) {
    console.error("Could not synchronize WhyChanged releases; using preserved release history.", error);
    return historicalReleases;
  }
}

