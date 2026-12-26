export const guideVersion = "v0.2.0";

export const guides = {
  "php-composer": {
    title: "PHP and Composer",
    description: "Diagnose Composer platform failures by comparing PHP versions, extensions, and INI loading.",
  },
  "rust-cargo": {
    title: "Rust and Cargo",
    description: "Trace failing Cargo builds to toolchain, lockfile, or project linker configuration changes.",
  },
  "node-npm": {
    title: "Node.js and npm",
    description: "Debug npm builds after a Node.js switch or lockfile change, including in monorepos.",
  },
  python: {
    title: "Python",
    description: "Investigate Python test failures after a virtual environment or interpreter change.",
  },
  "ci-troubleshooting": {
    title: "CI troubleshooting",
    description: "Capture comparable CI runs, diagnose missing baselines, and preserve the build exit status.",
  },
  "privacy-security": {
    title: "Privacy and security",
    description: "Understand snapshot inputs, local history, fingerprint keys, update checks, and safe sharing.",
  },
};

export type GuideSlug = keyof typeof guides;

export function guidePath(slug: string) {
  return `/docs/${slug}`;
}
