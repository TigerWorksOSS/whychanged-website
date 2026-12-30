import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { normalizeStableReleases } from "../src/lib/release-parser.ts";

test("release fetch and sync endpoint share the invalidated cache tag", () => {
  const releasesSource = readFileSync(new URL("../src/lib/releases.ts", import.meta.url), "utf8");
  const routeSource = readFileSync(new URL("../src/app/api/releases/route.ts", import.meta.url), "utf8");

  assert.match(releasesSource, /export const releasesCacheTag = "github-releases"/);
  assert.match(releasesSource, /next: \{ revalidate: 3600, tags: \[releasesCacheTag\] \}/);
  assert.match(releasesSource, /cacheTag\(releasesCacheTag\)/);
  assert.match(routeSource, /revalidateTag\(releasesCacheTag, \{ expire: 0 \}\)/);
  assert.match(routeSource, /revalidatePath\("\/"\)/);
  assert.match(routeSource, /revalidatePath\("\/changelog"\)/);
});

test("shows only published stable releases in newest first order", () => {
  const releases = normalizeStableReleases([
    { tag_name: "v2", name: "Second", body: "notes", html_url: "https://example.test/v2", published_at: "2026-02-02T00:00:00Z", draft: false, prerelease: false },
    { tag_name: "v3-rc", name: "Candidate", body: "", html_url: "https://example.test/rc", published_at: "2026-03-01T00:00:00Z", draft: false, prerelease: true },
    { tag_name: "v4-draft", name: "Draft", body: "", html_url: "https://example.test/draft", published_at: null, draft: true, prerelease: false },
    { tag_name: "v1", name: null, body: null, html_url: "https://example.test/v1", published_at: "2026-01-01T00:00:00Z", draft: false, prerelease: false },
  ]);

  assert.deepEqual(releases.map((release) => release.tag), ["v2", "v1"]);
  assert.equal(releases[1].title, "v1");
  assert.equal(releases[1].body, "Release notes are available on GitHub.");
});

test("rejects malformed API payloads", () => {
  assert.throws(() => normalizeStableReleases({ releases: [] }), /not an array/);
});

test("extracts both x64 and ARM64 Windows MSI assets and ignores non-MSI or invalid assets", () => {
  const [release] = normalizeStableReleases([
    {
      tag_name: "v0.3.0",
      name: "v0.3.0",
      body: "Windows MSI support",
      html_url: "https://github.com/TigerWorksOSS/whychanged/releases/tag/v0.3.0",
      published_at: "2026-04-01T00:00:00Z",
      draft: false,
      prerelease: false,
      assets: [
        { name: "whychanged-v0.3.0-windows-x86_64.msi", browser_download_url: "https://github.com/TigerWorksOSS/whychanged/releases/download/v0.3.0/whychanged-v0.3.0-windows-x86_64.msi" },
        { name: "whychanged-v0.3.0-windows-x86_64.msi.sha256", browser_download_url: "https://github.com/TigerWorksOSS/whychanged/releases/download/v0.3.0/whychanged-v0.3.0-windows-x86_64.msi.sha256" },
        { name: "whychanged-v0.3.0-windows-aarch64.msi", browser_download_url: "https://github.com/TigerWorksOSS/whychanged/releases/download/v0.3.0/whychanged-v0.3.0-windows-aarch64.msi" },
        { name: "whychanged-v0.3.0-windows-aarch64.msi.sha256", browser_download_url: "https://github.com/TigerWorksOSS/whychanged/releases/download/v0.3.0/whychanged-v0.3.0-windows-aarch64.msi.sha256" },
        { name: "whychanged-x86_64-pc-windows-msvc.zip", browser_download_url: "https://github.com/TigerWorksOSS/whychanged/releases/download/v0.3.0/whychanged-x86_64-pc-windows-msvc.zip" },
      ],
    },
  ]);

  assert.deepEqual(release.windowsMsi, {
    x64: "https://github.com/TigerWorksOSS/whychanged/releases/download/v0.3.0/whychanged-v0.3.0-windows-x86_64.msi",
    arm64: "https://github.com/TigerWorksOSS/whychanged/releases/download/v0.3.0/whychanged-v0.3.0-windows-aarch64.msi",
  });
});

test("handles single-architecture MSI releases and releases without MSI assets", () => {
  const releases = normalizeStableReleases([
    {
      tag_name: "v0.3.2",
      name: "v0.3.2",
      body: "ARM64 only",
      html_url: "https://example.test/v0.3.2",
      published_at: "2026-04-03T00:00:00Z",
      draft: false,
      prerelease: false,
      assets: [
        { name: "whychanged-v0.3.2-windows-aarch64.msi", browser_download_url: "https://example.test/v0.3.2/whychanged-v0.3.2-windows-aarch64.msi" },
        { name: "whychanged-v0.3.2-windows-x86_64.msi", browser_download_url: "http://insecure.example.test/x64.msi" },
      ],
    },
    {
      tag_name: "v0.3.1",
      name: "v0.3.1",
      body: "x64 only",
      html_url: "https://example.test/v0.3.1",
      published_at: "2026-04-02T00:00:00Z",
      draft: false,
      prerelease: false,
      assets: [
        { name: "whychanged-v0.3.1-windows-x86_64.msi", browser_download_url: "https://example.test/v0.3.1/whychanged-v0.3.1-windows-x86_64.msi" },
      ],
    },
    {
      tag_name: "v0.2.0",
      name: "v0.2.0",
      body: "No MSI",
      html_url: "https://example.test/v0.2.0",
      published_at: "2026-04-01T00:00:00Z",
      draft: false,
      prerelease: false,
      assets: [
        { name: "whychanged-x86_64-pc-windows-msvc.zip", browser_download_url: "https://example.test/v0.2.0/whychanged-x86_64-pc-windows-msvc.zip" },
      ],
    },
  ]);

  assert.deepEqual(releases[0].windowsMsi, { arm64: "https://example.test/v0.3.2/whychanged-v0.3.2-windows-aarch64.msi" });
  assert.deepEqual(releases[1].windowsMsi, { x64: "https://example.test/v0.3.1/whychanged-v0.3.1-windows-x86_64.msi" });
  assert.equal(releases[2].windowsMsi, undefined);
});
