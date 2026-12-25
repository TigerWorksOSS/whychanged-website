export type GitHubRelease = {
  tag_name: string;
  name: string | null;
  body: string | null;
  html_url: string;
  published_at: string | null;
  draft: boolean;
  prerelease: boolean;
};

export type Release = {
  tag: string;
  title: string;
  body: string;
  url: string;
  publishedAt: string | null;
};

export function normalizeStableReleases(payload: unknown): Release[] {
  if (!Array.isArray(payload)) throw new Error("GitHub releases response was not an array");
  return payload
    .filter((item): item is GitHubRelease => {
      if (!item || typeof item !== "object") return false;
      const release = item as Partial<GitHubRelease>;
      return release.draft === false && release.prerelease === false && typeof release.tag_name === "string" && typeof release.html_url === "string";
    })
    .map((release) => ({
      tag: release.tag_name,
      title: release.name?.trim() || release.tag_name,
      body: release.body?.trim() || "Release notes are available on GitHub.",
      url: release.html_url,
      publishedAt: release.published_at,
    }))
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}
