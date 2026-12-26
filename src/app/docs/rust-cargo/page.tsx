import Link from "next/link";
import Guide, { guideMetadata, Snippet } from "@/components/guide";

const slug = "rust-cargo";
export const metadata = guideMetadata(slug);

export default function Page() {
  return (
    <Guide slug={slug}>
      <section>
        <h2>Compare a failing workspace test</h2>
        <p>From a Cargo workspace with a valid lockfile, record a passing test run before changing the toolchain or build settings.</p>
        <Snippet>{`whychanged init
whychanged run -- cargo test --locked`}</Snippet>
        <p>If the test later fails, repeat the same invocation from the workspace root and then run the comparison separately.</p>
        <Snippet>{`whychanged run -- cargo test --locked
whychanged diff
whychanged doctor`}</Snippet>
        <p>If Cargo says the lockfile needs updating, check the manifest and lockfile changes before regenerating it. If the linker fails after a toolchain update, compare the <code>rustc</code> and <code>cargo</code> versions and paths. With rustup, a shim can stay at the same path while its reported toolchain version changes.</p>
      </section>
      <section>
        <h2>Track project linker settings</h2>
        <p>The default file inputs include root <code>Cargo.toml</code>, <code>Cargo.lock</code>, <code>rust-toolchain.toml</code>, and <code>rust-toolchain</code>. A root manifest or either toolchain file selects the Cargo and rustc version probes. <code>CARGO_HOME</code> and <code>RUSTUP_TOOLCHAIN</code> are built-in environment inputs.</p>
        <p>If your project uses <code>.cargo/config.toml</code> or sets <code>RUSTFLAGS</code> outside of Cargo, add these inputs in <code>.whychanged/snapshot.json</code> at the project root before taking a baseline.</p>
        <Snippet>{`{
  "files": [".cargo/config.toml"],
  "environment": ["RUSTFLAGS"]
}`}</Snippet>
        <p>A changed file fingerprint tells you which file to inspect for edits, such as a target linker override. A changed <code>RUSTFLAGS</code> fingerprint tells you to check the job or shell that set it. WhyChanged records neither file contents nor the variable’s value in history.</p>
      </section>
      <section>
        <h2>Where coverage ends</h2>
        <p>Workspace member manifests and global Cargo configuration are outside the default file list. A nested project can add literal file paths and opt into <code>rustc,cargo</code> via <code>WHICHANGED_RUNTIMES</code>. System linkers, native libraries, and build caches can change without a direct snapshot signal. Check the Cargo or linker error for the actual failing operation. See <Link href="/docs/privacy-security#inputs">snapshot input limits</Link>.</p>
      </section>
    </Guide>
  );
}
