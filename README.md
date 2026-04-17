# DeFlo & Co

Portfolio site for [DeFlo & Co](https://defloandco.com), an interior design studio in Los Angeles.

## Stack

- **Next.js** (App Router) + Tailwind CSS
- **Sanity** for content management (studio at `/studio`)
- **Vercel** for hosting

No backend. See [ADR 001](docs/adr/001-stack-simplification.md) for why.

## Local Development

```
npm install
npm run dev
```

Requires a `.env.local` with Sanity credentials.  See [ADR 002](docs/adr/002-headless-cms-sanity.md) for the CMS setup.

## Architecture Decisions

- [ADR 001: Stack Simplification](docs/adr/001-stack-simplification.md)
- [ADR 002: Headless CMS — Sanity](docs/adr/002-headless-cms-sanity.md)

## Design Documentation

- [Typography](docs/design/typography.md)
- [Layout Patterns](docs/design/layout-patterns.md)
