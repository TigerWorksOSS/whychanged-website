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
