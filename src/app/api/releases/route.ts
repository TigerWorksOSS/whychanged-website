import { fetchStableReleases, releasesCacheTag } from "@/lib/releases";
import { revalidatePath, revalidateTag } from "next/cache";

export async function GET() {
  try {
    const releases = await fetchStableReleases();
    return Response.json({ releases });
  } catch (error) {
    console.error("Could not load stable WhyChanged releases.", error);
    return Response.json({ error: "Release information is temporarily unavailable." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const authorization = request.headers.get("authorization");
  const runId = request.headers.get("x-github-run-id");
  if (!authorization?.startsWith("Bearer ") || !runId || !/^\d+$/.test(runId)) {
    return Response.json({ error: "A GitHub Actions workflow token and run ID are required." }, { status: 401 });
  }

  try {
    const runResponse = await fetch(
      `https://api.github.com/repos/TigerWorksOSS/whychanged-website/actions/runs/${runId}`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          Authorization: authorization,
          "X-GitHub-Api-Version": "2022-11-28",
          "User-Agent": "WhyChanged-Website-Release-Sync",
        },
        cache: "no-store",
      },
    );
    if (!runResponse.ok) return Response.json({ error: "Workflow run could not be verified." }, { status: 403 });
    const run = await runResponse.json();
    if (
      run.event !== "workflow_dispatch" ||
      run.head_branch !== "main" ||
      run.path?.split("@")[0] !== ".github/workflows/sync-releases.yml"
    ) {
      return Response.json({ error: "Only the manual release synchronization workflow can refresh this cache." }, { status: 403 });
    }
    revalidateTag(releasesCacheTag, { expire: 0 });
    revalidatePath("/");
    revalidatePath("/changelog");
    return Response.json({ synchronized: true });
  } catch (error) {
    console.error("Could not verify manual release synchronization.", error);
    return Response.json({ error: "Release synchronization is temporarily unavailable." }, { status: 503 });
  }
}
