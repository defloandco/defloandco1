# ADR 002: Headless CMS  - Sanity

**Date:** 2026-03-07
**Status:** Accepted

## Context

The site needs a content management layer so the client can update projects, blog posts, and images without hiring a developer. The previous stack used Django admin for this, which required a full Python backend, database, migrations, and Docker orchestration.

We evaluated four options:

- **Sanity**  - Schema-as-code (TypeScript), hosted API + asset CDN, generous free tier, first-party Next.js integration (`next-sanity`).
- **Contentful**  - Polished admin UI, less developer control over the editing experience, tighter free tier (5 users, 25K records).
- **Payload CMS**  - Self-hosted, open source. Powerful but requires infrastructure to run, which conflicts with our stack simplification goals (see [ADR 001](001-stack-simplification.md)).
- **Headless WordPress**  - Would preserve familiarity with the existing site's CMS, but still requires hosting a PHP/MySQL backend.  Adds the same infrastructure burden we're trying to eliminate (see [ADR 001](001-stack-simplification.md)).

## Decision

Use Sanity as the headless CMS for content management.

### Why Sanity

- **Schema-as-code:** Content models are defined in TypeScript and version-controlled alongside the app. The developer controls the structure; the client gets a generated editing UI.
- **Next.js integration:** `next-sanity` is first-party and well-maintained. GROQ (Sanity's query language) maps cleanly to our existing data layer functions.
- **Image CDN:** Sanity handles image uploads, storage, and on-the-fly transforms/optimization  - important for a photography-heavy portfolio site.
- **Hosted:** No database, no backend, no infrastructure to manage. Aligns with the stack simplification rationale in ADR 001.
- **Free tier:** 2 projects, 500K API requests/month, 20GB assets. More than sufficient for this site.
- **RBAC:** Client gets "Editor" access (content only). Developer retains "Admin" (schema, settings, billing).

### Integration plan

The static data layer (`lib/project-data.ts`, `lib/blog-data.ts`) already uses typed arrays with lookup functions (`getProjectRecord`, `getBlogPosts`, etc.). The CMS integration swaps the static arrays for GROQ queries while preserving the same function signatures. The rest of the app doesn't change.

## Consequences

- Sanity is a third-party dependency  - if their API goes down, content fetches fail. Mitigated by static generation (content is fetched at build time, not on every request).
- The client needs to learn Sanity's editing UI. It's simpler than WordPress for their use case (only projects + blog posts), but it's new.
- Schema changes require a code deploy. This is intentional  - the developer controls the content model.
