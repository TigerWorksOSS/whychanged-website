import Link from "next/link";
import Guide, { guideMetadata, Snippet } from "@/components/guide";

const slug = "node-npm";
export const metadata = guideMetadata(slug);

export default function Page() {
  return (
    <Guide slug={slug}>
      <section>
        <h2>Compare before and after a Node switch</h2>
        <p>Use a project with dependencies installed and a passing <code>build</code> script. Run this in the directory where you normally build.</p>
        <Snippet>{`whychanged init
whychanged run -- npm run build`}</Snippet>
        <p>Suppose the build starts failing after a terminal or runner picks up a different Node installation. Repeat the invocation from the same directory, then inspect what changed.</p>
        <Snippet>{`whychanged run -- npm run build
whychanged diff
whychanged doctor`}</Snippet>
        <p>Check which PATH entry supplied Node and npm. Even installations reporting the same version can resolve from different places. If the lockfile changed too, inspect its edits and the build error before deciding whether to restore the Node version or fix dependency drift.</p>
      </section>
      <section>
        <h2>Track nested workspace manifests</h2>
        <p>Root <code>package.json</code>, <code>package-lock.json</code>, <code>.nvmrc</code>, <code>.node-version</code>, <code>pnpm-lock.yaml</code>, and <code>yarn.lock</code> are fingerprinted and select Node and npm probes. A pnpm or Yarn lockfile also selects the corresponding package manager probe. <code>NODE_ENV</code> is tracked by default.</p>
        <p>For a monorepo with a build under <code>packages/web</code>, put this in <code>.whychanged/snapshot.json</code> at the project root before recording a baseline.</p>
        <Snippet>{`{
  "files": ["packages/web/package.json", "packages/web/package-lock.json"]
}`}</Snippet>
        <p>Use only paths that apply to your layout. npm workspaces commonly share the root lockfile, which is already tracked. If no Node markers select your probes, set <code>WHICHANGED_RUNTIMES</code> to <code>node,npm</code> for both runs.</p>
      </section>
      <section>
        <h2>Where coverage ends</h2>
        <p>WhyChanged probes the Node and npm visible before the child starts. npm scripts can change PATH or launch another runtime. The snapshot does not enumerate <code>node_modules</code>, registry responses, or npm cache contents. The shell examples assume a Unix-like environment. Windows <code>.cmd</code> and <code>.bat</code> argument handling remains unverified in WhyChanged. See <Link href="/docs/privacy-security#inputs">snapshot input limits</Link>.</p>
      </section>
    </Guide>
  );
}
