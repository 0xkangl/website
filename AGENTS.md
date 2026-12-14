# site-0xkangl

Keep code, contracts and conventions in this single-repository project.

## Web application

React 19 + TypeScript + Vite 8, built with Node.js 26 and npm. Cloudflare Workers serves static files from `dist/`. GitHub Actions runs `make release-check` before `make deploy`. See [deployment and rollback](docs/deployment.md).

## Product artwork

When adding or updating a product card, check the product’s official repository or website for its current logo. Redraw its distinctive silhouette and proportions by hand as inline SVG in [ProjectArt.tsx](src/ProjectArt.tsx). Use the portfolio’s neon outlines, dot patterns and individual accent colors. If the product has no identifiable logo, use an original illustration of its purpose. Check the rendered cards on desktop and mobile in both themes.

## Development Workflow

Follow global engineering guidelines within user and project requirements.

- Implement clear, reversible changes directly. Verify the outcome.
- Update the spec before material changes to behavior, contracts, architecture, data handling or migrations.
- Seek review when required or when a consequential decision remains open. Carry approvals forward.
- Consult [WORKFLOW.md](./WORKFLOW.md) for specs, contracts, plans or TDD. When dependencies, sequencing or acceptance checks warrant a plan, write it in `docs/plans/` and link any governing spec.

## Specifications & Contracts

Store governing contracts and conventions directly under `docs/`. Link each here by relative path, including API schemas, error codes, response envelopes, retries, authentication and domain contracts.

<!-- Add links here. -->

Fix contract violations or agree on a contract change first. Feature designs in `docs/specs/` capture intent and need no index entry. Verify current behavior against code and flag stale designs. Create directories with their first document.

### Convention Documents

Use `code-conventions` when available. Otherwise follow project guidance unless the host requires the skill.

Define settled terms in [CONTEXT.md](./CONTEXT.md). For domain-driven designs, document bounded contexts, aggregate roots, their invariants and interfaces between contexts.

## Build & Verification

- `make help` lists targets.
- `make install` installs the locked dependencies and Chromium.
- `make test` builds the site and runs Playwright against the production preview. Coverage includes navigation, project filtering and destinations, theme persistence, blocked storage, contact links and mobile overflow.
- `make check` runs Biome, TypeScript and the browser suite. For release checks use `make release-check`, which adds npm audit and Wrangler dry-run.

## Progress Tracking

Consult [ROADMAP.md](./ROADMAP.md) when planning or resuming tracked work or when sequencing or blockers matter. Update tracked status and decisions. Keep implemented work **In Progress** until verified, record verification in **Done**, and put uncertainties in **Open Questions**. Routine untracked edits and read-only work need no entry.

Document current usage in [README.md](./README.md).
