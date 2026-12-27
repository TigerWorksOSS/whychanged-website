import Link from "next/link";
import Guide, { guideMetadata, Snippet } from "@/components/guide";

const slug = "privacy-security";
export const metadata = guideMetadata(slug);

export default function Page() {
  return (
    <Guide slug={slug}>
      <section>
        <h2>Review local diagnostics before sharing</h2>
        <p>Beta TUI screens can reveal paths, branches and runtime versions even when environment values are hidden. Use synthetic history for demos. Language and beta preferences stay local. SQLite can create sidecar files while reading history. Protect these alongside the database.</p>
        <p>If a colleague asks for a JSON report after a failed build, inspect it locally first.</p>
        <Snippet>{`whychanged diff --json
whychanged retention --json`}</Snippet>
        <p>Share only relevant excerpts. Remove private project and executable paths, PATH entries, Git refs, internal filenames, environment variable names, version text, and notes as appropriate. The SQLite history also contains command basenames, run timing, exit status, and keyed fingerprints. Raw arguments, child output, selected file contents, and environment values other than bounded PATH metadata stay out of the history. Child output still goes to the terminal or CI logs, and free-text annotations can contain anything you enter.</p>
      </section>
      <section id="inputs">
        <h2>Choose snapshot inputs and understand their limits</h2>
        <p>Snapshots are taken before tracked runs. Built-in file inputs cover common root manifests, lockfiles, and tool-version files. The snapshot also includes platform details, selected environment variables and, when available, Git commit, branch, and bounded working-tree state. Git state can be skipped when Git filters are configured, and dirty submodule contents are excluded.</p>
        <p>To include a specific project file or a nonsecret setting, put a file like this at <code>.whychanged/snapshot.json</code> in the project root before both runs.</p>
        <Snippet>{`{
  "files": ["config/build.toml"],
  "environment": ["BUILD_PROFILE"]
}`}</Snippet>
        <p>Both lists are optional. Use literal project-relative paths with forward slashes and variable names with letters, digits, or underscores, starting with a letter or underscore. The config must be regular JSON of at most 16 KiB, with up to 32 file entries and 64 environment entries. An unreadable or invalid config or unknown field falls back to defaults. Invalid entries, missing inputs, symlinks, and files over 4 MiB are skipped. Common secret markers such as <code>TOKEN</code> and <code>PASSWORD</code> in variable names are filtered. Keep secrets out of custom inputs even if their names would pass the filter.</p>
        <p>Project markers select supported version probes. <code>WHICHANGED_RUNTIMES</code> can add supported names such as <code>node,npm</code>. Version probes run the resolved executables with <code>--version</code> and record their paths and a version line when successful. Missing, failing, or timed-out version probes can be omitted. PATH reporting keeps up to 32 ordered entries with at most 256 characters per displayed entry. Older or capped snapshots can have incomplete ordered PATH detail. These comparisons cover recorded inputs and suggest leads to investigate. Only run trusted tools and use a trusted PATH because probes execute programs with your user’s privileges.</p>
      </section>
      <section>
        <h2>Protect the history and fingerprint key</h2>
        <p>New histories on macOS, Windows, and Linux use Keychain, Credential Manager, or an available Secret Service by default. If the store cannot supply a key, the child still runs and capture can be skipped. A fresh headless history can use the <Link href="/docs/ci-troubleshooting">private file backend</Link>. Keep that file and its database private. Filesystem and credential-store protections depend on the host. The database contains readable metadata, and the protections cannot secure it against a compromised user account.</p>
        <p>Default retention is 365 days, 1,000 executions per project, and 50,000 total. Cleanup occurs when a new execution is saved. <code>retention</code> previews what is eligible without deleting records.</p>
      </section>
      <section>
        <h2>Control update requests</h2>
        <p>WhyChanged keeps snapshots local and needs no account. Its automatic update checks are enabled by default and contact the official GitHub release API. GitHub sees ordinary network metadata such as the requesting IP, while the update request omits run history and snapshot data. Disable automatic checks for the active WhyChanged data profile with.</p>
        <Snippet>{`whychanged update disable
whychanged update status`}</Snippet>
        <p>Explicit update checks still work after opting out. The wrapped command or a probed executable can make its own network requests. See the <a href="https://github.com/TigerWorksOSS/whychanged/blob/v0.2.0/SECURITY.md">v0.2.0 security policy and private reporting instructions</a>.</p>
      </section>
    </Guide>
  );
}
