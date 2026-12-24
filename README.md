# WhyChanged website

The official website for [WhyChanged](https://github.com/TigerWorksOSS/whychanged), a local-first CLI that compares a failed command with its last successful run.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS 4

## Development

```sh
npm install
npm run dev
```

## Verification

```sh
npm run lint
npm run typecheck
npm run build
```

## Pages

- `/` — product overview and installation commands
- `/docs` — installation, CLI reference, shell tracking, and storage details
- `/changelog` — published release notes

The site is deployed at [whychanged.vercel.app](https://whychanged.vercel.app). The `main` branch is connected to Vercel for production deployments.
