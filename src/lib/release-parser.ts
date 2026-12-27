export type GitHubReleaseAsset = {
  name: string;
  browser_download_url: string;
};

export type GitHubRelease = {
  tag_name: string;
  name: string | null;
  body: string | null;
  html_url: string;
  published_at: string | null;
  draft: boolean;
  prerelease: boolean;
  assets?: unknown;
};

export type WindowsMsiAssets = {
  x64?: string;
  arm64?: string;
};

export type Release = {
  tag: string;
  title: string;
  body: string;
  url: string;
  publishedAt: string | null;
  windowsMsi?: WindowsMsiAssets;
};

function extractWindowsMsi(tag: string, assets: unknown): WindowsMsiAssets | undefined {
  if (!Array.isArray(assets)) return undefined;
  const msi: WindowsMsiAssets = {};
  const x64Name = `whychanged-${tag}-windows-x86_64.msi`;
  const arm64Name = `whychanged-${tag}-windows-aarch64.msi`;
  for (const item of assets) {
    if (!item || typeof item !== "object") continue;
    const { name, browser_download_url } = item as Partial<GitHubReleaseAsset>;
    if (typeof name !== "string" || typeof browser_download_url !== "string" || !browser_download_url.startsWith("https://")) continue;
    if (name === x64Name) msi.x64 = browser_download_url;
    else if (name === arm64Name) msi.arm64 = browser_download_url;
  }
  return msi.x64 || msi.arm64 ? msi : undefined;
}

export function normalizeStableReleases(payload: unknown): Release[] {
  if (!Array.isArray(payload)) throw new Error("GitHub releases response was not an array");
  return payload
    .filter((item): item is GitHubRelease => {
      if (!item || typeof item !== "object") return false;
      const release = item as Partial<GitHubRelease>;
      return release.draft === false && release.prerelease === false && typeof release.tag_name === "string" && typeof release.html_url === "string";
    })
    .map((release) => {
      const windowsMsi = extractWindowsMsi(release.tag_name, release.assets);
      return {
        tag: release.tag_name,
        title: release.name?.trim() || release.tag_name,
        body: release.body?.trim() || "Release notes are available on GitHub.",
        url: release.html_url,
        publishedAt: release.published_at,
        ...(windowsMsi ? { windowsMsi } : {}),
      };
    })
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}
