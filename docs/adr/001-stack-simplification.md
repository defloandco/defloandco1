# ADR 001: Stack Simplification

**Date:** 2026-03-06
**Status:** Accepted

## Context

This site is a portfolio for DeFlo & Co, an interior design studio in Los Angeles. It was originally built as a Django + Next.js monorepo with Docker, nginx, and a custom admin panel.

## ICP Profile

The client is a design-forward small business. Their concerns are almost entirely visual: how the site looks, how the photography is presented, whether it "feels right." They do not care about — and should not need to think about — tech stack, infrastructure, deployment, or code quality.

They have had a negative experience with a prior developer. Budget for development is limited, and the next developer who touches this codebase may not be highly skilled.

## Decision: Next.js only, deploy to Vercel

**Why not a VPS with Docker?**
A VPS requires infrastructure knowledge (nginx, compose, TLS, process management) that a future developer may not have. Every layer of infrastructure is a maintenance burden and a potential point of failure that the client cannot diagnose or fix. For a portfolio site serving mostly static content, this overhead buys nothing.

**Why Vercel?**
Vercel is purpose-built for Next.js. Deployment is "connect repo, push to main." There is no server to manage, no Docker to configure, no nginx to debug. The free tier covers this site's traffic. Preview deployments make the client review loop trivial. Any developer who knows Next.js can work on this without learning the deployment pipeline.

**Why not keep Django for content management?**
The Django admin solved a real need (self-service content updates) but at disproportionate cost: a Python backend, a database, migrations, seed scripts, API serializers, Docker orchestration, and a reverse proxy. All of this to let the client occasionally swap a photo or edit a paragraph.

A headless CMS provides the same self-service capability through a polished visual UI, with zero infrastructure to maintain. The client gets a better editing experience, and the codebase stays simple.

## Decision: Design for self-serviceability

The client should be able to update content (projects, blog posts, photos, copy) without hiring a developer. A headless CMS handles this. For structural changes (new pages, layout modifications), any Next.js-literate freelancer should be able to pick up the codebase — there are no custom abstractions, no clever patterns, just components and a CMS integration.

## What we preserved

- All TypeScript types and data layer interfaces (`ProjectRecord`, `BlogRecord`, etc.)
- The same function signatures (`getProjectRecord`, `getBlogPosts`, etc.) so wiring a CMS is a drop-in replacement
- Reference copies of the original data layer in `.ref/`
