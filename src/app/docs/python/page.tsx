import Link from "next/link";
import Guide, { guideMetadata, Snippet } from "@/components/guide";

const slug = "python";
export const metadata = guideMetadata(slug);

export default function Page() {
  return (
    <Guide slug={slug}>
      <section>
        <h2>Compare a virtual environment failure</h2>
        <p>In a Unix-like shell, activate your project’s existing <code>.venv</code> and record a passing run. This example assumes a test suite discoverable by the standard library’s unittest runner.</p>
        <Snippet>{`source .venv/bin/activate
whychanged init
whychanged run -- python3 -m unittest discover`}</Snippet>
        <p>If the same tests fail with an import error in a new terminal, run the identical command in that terminal from the same project directory, then compare.</p>
        <Snippet>{`whychanged run -- python3 -m unittest discover
whychanged diff
whychanged doctor`}</Snippet>
        <p>Look for a removed <code>VIRTUAL_ENV</code> input, changed PATH order, or a <code>python3</code> path outside the virtual environment. These can explain why the interpreter sees a different set of packages even when its version is identical. Confirm by activating the intended environment and rerunning the tests.</p>
      </section>
      <section>
        <h2>Track dependency inputs specific to your project</h2>
        <p>Root <code>pyproject.toml</code>, <code>uv.lock</code>, <code>requirements.txt</code>, and <code>.python-version</code> select <code>python3</code> and <code>python</code> probes and are fingerprinted. WhyChanged also fingerprints selected environment inputs such as <code>VIRTUAL_ENV</code>, <code>PYENV_VERSION</code>, and <code>CONDA_DEFAULT_ENV</code> when present.</p>
        <p>If your test dependencies live in <code>requirements-dev.txt</code>, or your tests rely on a custom <code>PYTHONPATH</code>, add the following to the root <code>.whychanged/snapshot.json</code> before recording the baseline.</p>
        <Snippet>{`{
  "files": ["requirements-dev.txt"],
  "environment": ["PYTHONPATH"]
}`}</Snippet>
      </section>
      <section>
        <h2>Where coverage ends</h2>
        <p>The probes inspect PATH-resolved interpreters. A Python launcher or an absolute executable path can select a different interpreter. WhyChanged does not list installed distributions or probe pip, uv, or Poetry versions. Rebuilding an environment in place can change installed packages while its path and Python version stay the same. Check dependency installation and the original traceback if the comparison finds no relevant changes. See <Link href="/docs/privacy-security#inputs">snapshot input limits</Link>.</p>
      </section>
    </Guide>
  );
}
