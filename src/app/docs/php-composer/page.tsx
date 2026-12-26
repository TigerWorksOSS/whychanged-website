import Link from "next/link";
import Guide, { guideMetadata, Snippet } from "@/components/guide";

const slug = "php-composer";
export const metadata = guideMetadata(slug);

export default function Page() {
  return (
    <Guide slug={slug}>
      <section>
        <h2>Capture a working platform check</h2>
        <p>Start in a trusted Composer project with a lockfile and working PHP and Composer executables on PATH. Run the platform check before changing PHP versions or INI settings.</p>
        <Snippet>{`whychanged init
whychanged run -- composer check-platform-reqs --lock`}</Snippet>
        <p>After switching PHP installations, repeat the exact check from the same directory. For example, Composer can fail if your lockfile requires PHP 8.6 or newer and the current shell resolves PHP 8.4. Compare with the earlier pass, then check current resolution.</p>
        <Snippet>{`whychanged run -- composer check-platform-reqs --lock
whychanged diff
whychanged doctor`}</Snippet>
        <p>Run the comparison separately after the expected failure. Check whether PHP resolved from a different PATH entry or Composer reports a different version. Composer’s terminal output identifies the version or extension requirement that failed.</p>
      </section>
      <section>
        <h2>Record CLI PHP modules and INI loading</h2>
        <p>WhyChanged fingerprints root <code>composer.json</code>, <code>composer.lock</code>, and <code>.php-version</code>. Any one of these files selects the normal <code>php</code> and <code>composer</code> version probes. If the markers live only in a subdirectory, set the following variable before both runs.</p>
        <Snippet>export WHICHANGED_RUNTIMES=php,composer</Snippet>
        <p>To diagnose a missing extension across runs, save this optional configuration as <code>.whychanged/runtime-probes.json</code> at the project root before capturing the baseline.</p>
        <Snippet>{`{
  "probes": ["php-version", "php-modules", "php-ini"]
}`}</Snippet>
        <p>The fixed PHP calls are <code>--version</code>, <code>-m</code>, and <code>--ini</code>. They retain a PHP version token, sorted PHP and Zend module names, and whether an INI file was loaded, a scan directory was configured, and how many extra INI files were parsed. The configuration must be a regular JSON file of at most 4 KiB. Unknown fields or probe names invalidate it. Use <code>whychanged doctor --json</code> for current results. A missing executable is reported as unavailable, and an unsuccessful or unparseable probe is incomplete.</p>
      </section>
      <section>
        <h2>What to verify separately</h2>
        <p>The probes describe PATH-resolved CLI PHP. PHP-FPM, containers, or a Composer launcher that selects its own interpreter can use different settings. The INI summary omits paths and contents, and a module list cannot identify the INI directive that caused a failure. A baseline taken before enabling the probes has no earlier PHP diagnostic results for comparison. See the <Link href="/docs/privacy-security">snapshot and sharing limits</Link>.</p>
      </section>
    </Guide>
  );
}
