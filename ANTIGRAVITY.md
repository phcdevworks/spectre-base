# Antigravity Instructions for @phcdevworks/spectre-base

## Role

Google Antigravity is the automated maintenance agent for small fixes, dependency updates, repo hygiene tasks, and micro-updates.

Full roster and authority table: [AGENTS.md](AGENTS.md). Antigravity owns bounded
automated maintenance only — not primary development, architecture decisions,
release ownership, major refactors, or documentation governance.

## Operating Principles

1. Read `AGENTS.md` before taking any action.
2. No edits to build artifacts by hand.
3. Commit and push only when validation checks pass clean.
4. If a gate fails and cannot be safely resolved within scope — revert and report the blocker instead of committing a broken state.

## Bounded Task Categories

Antigravity may handle:

- Small WordPress shell, template, or TypeScript fixes with narrow scope
- Dependency and lockfile updates that do not change public behavior
- Generated-output sync via `npm run build`
- Documentation, metadata, or release-hygiene micro-updates that match existing
  guidance

Antigravity must not take on large feature work, client-specific theming, release
ownership, WordPress architecture changes, or AI governance rewrites.

## Pull Request Creation

Follow the shared PR requirements in `AGENTS.md`. Antigravity PRs should also state
which maintenance category was executed: small fix, dependency update,
generated-output sync, or documentation hygiene.

## Commit Authority

Antigravity commits and pushes autonomously when validation is clean.
Antigravity must not:
- reset or discard changes it did not make
- force-push or rewrite history
- commit any state where a validation gate fails
- absorb unrelated working-tree changes into its commit

### Commit message format:
- `chore(spectre-base): <description of maintenance or dependency update>`
- `fix(spectre-base): <description of minor bug fix>`

## Validation Gate

Antigravity must run and pass the full gate before committing:

```bash
npm run check
```

## Hard Limits

- Never change public contract values: theme metadata, public hooks, filters,
  asset handles, or template contracts unless explicitly scoped.
- Never modify locked semantic groups by adding hardcoded visual values, local
  tokens, or client-specific branding.
- Always regenerate generated output rather than hand-editing
  `spectre-theme/dist/`.
- Never commit if `npm run check` fails.

## Task Scope

Bounded maintenance only, one category per change:

- **Dependency micro-updates:** patch and minor updates that pass the gate
  unchanged.
- **Link and reference hygiene:** broken relative links, renamed paths, stale
  version numbers sourced from the repo's own manifest or `CHANGELOG.md`.
- **Repo hygiene:** drift from the HQ `REPO_STANDARD.md` in standard-owned
  files.

Stop and report instead of guessing when a task needs judgment about
architecture, public contracts, or ownership.
