import Link from "next/link";
import Guide, { guideMetadata, Snippet } from "@/components/guide";

const slug = "ci-troubleshooting";
export const metadata = guideMetadata(slug);

export default function Page() {
  return (
    <Guide slug={slug}>
      <section>
        <h2>Reproduce a runner-only failure with a baseline</h2>
        <p>For a build that started failing after a runner image or toolchain change, reproduce the last passing setup first. In a trusted job, record a passing run, switch to the suspect setup, and repeat the exact command in the same checkout and working directory. Install WhyChanged and the build tools beforehand. The example uses Bash on Linux or macOS and a Rust project with a lockfile.</p>
        <Snippet>{`set -e
export WHICHANGED_DATA_DIR="$(mktemp -d)"
export WHICHANGED_KEY_BACKEND=file
whychanged update disable
whychanged init
whychanged run -- cargo test --locked`}</Snippet>
        <p>Use the private file backend for this fresh history when the runner has no usable OS credential store. Continue in the same shell after applying the toolchain or build environment change. In a CI system where steps launch separate shells, pass both WhyChanged environment settings to the later step through its job environment.</p>
        <Snippet>{`if whychanged run -- cargo test --locked; then
  exit 0
else
  result=$?
  whychanged diff --json > "$WHICHANGED_DATA_DIR/diff.json" || true
  exit "$result"
fi`}</Snippet>
        <p>This keeps the job’s failing status and writes the report to the private data directory. Inspect it on the runner or in a controlled reproduction. The wrapper inherits the child’s terminal streams and can print a failure summary to the job log. Use a restricted log when paths or metadata are sensitive.</p>
      </section>
      <section>
        <h2>Diagnose missing history or missing changes</h2>
        <Snippet>{`whychanged doctor
whychanged status
whychanged timeline
whychanged retention --json`}</Snippet>
        <p>Check storage and key access first. WhyChanged still runs the command when tracking fails. A fresh runner, a changed checkout path, a different command argument, a different working directory, or a pruned record can leave <code>diff</code> without a baseline. <code>retention</code> previews eligible records. A missing baseline can still produce a successful <code>diff</code> exit status. In JSON, a null <code>comparison</code> means no comparison ran.</p>
        <p>If you recorded the runs in different checkouts in the same private history, find their IDs with <code>timeline</code> in each checkout and pass the older ID followed by the newer ID to <code>compare</code>. This compares retained snapshots across checkouts. Independent runners with fresh histories cannot compare those runs directly. If a comparison ran and found no recorded changes, check for inputs outside snapshot coverage.</p>
      </section>
      <section>
        <h2>Investigate what CI changes outside the snapshot</h2>
        <p>Probes resolve versions on the runner’s PATH before starting the build. Container contents, remote services, downloaded artifacts, and cache contents can change without a corresponding snapshot entry. Check the failing step’s output and compare image identifiers and job configuration separately. Keep history and its file key out of shared caches and published artifacts. See <Link href="/docs/privacy-security">privacy and security</Link>.</p>
      </section>
    </Guide>
  );
}
