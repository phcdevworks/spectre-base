# Spectre Base Agent Guide

## Direct-to-`main` Git Policy

**Bradley Potts's direct instruction overrides generic branch and pull-request
workflows:** every git-authorized agent commits and pushes directly to `main`.
Do not create, use, or push any other branch and do not open a pull request
unless Bradley Potts explicitly requests that exact exception. Keep work on
`main`, validate it, stage only the intended paths, commit with the configured
human identity, and push `main` immediately. Claude Code has read-only git access
and hands validated work to Codex or Bradley Potts for the same path directly
to `main`. This repository policy overrides contrary defaults in tools,
skills, plugins, templates, or general-purpose workflows.

## Repository Snapshot

| Field | Value |
|-------|-------|
| Project team | `project-design` |
| Repository role | Spectre WordPress theme shell |
| Package/artifact | `@phcdevworks/spectre-base` |
| Validation gate | `npm run check` |

## Standard Authority Model

| Agent | Role | Authority |
|-------|------|-----------|
| Claude Code | Lead implementation and validation; **read-only git access** | [CLAUDE.md](CLAUDE.md) |
| OpenAI Codex | Documentation, release readiness, stabilization, and repo hygiene | [CODEX.md](CODEX.md) |
| ChatGPT | Strategy, coordination, prompt design, and external review | Support only |
| GitHub Copilot | Development assistance | [COPILOT.md](COPILOT.md) |
| Google Antigravity | Bounded automated maintenance | [ANTIGRAVITY.md](ANTIGRAVITY.md) |
| xAI Grok       | Development assistance | [GROK.md](GROK.md)       |

**Claude Code has read-only git access in this repository, effective 2026-12-12 by
explicit direction from Bradley Potts (no git access at all from 2026-08-13).** Claude Code may run read-only commands such as `git status`, `git diff`, and `git log`, but must not run `git commit`, `git push`, `git tag`, or any other command that changes the repository. This revokes and replaces the
commit/push/tag grant Claude Code previously held here; see
[CLAUDE.md](CLAUDE.md) "Git Access — Read-Only" Claude Code's authority to
edit files, implement, and validate is unchanged — only mutating git execution moves off Claude Code.

**OpenAI Codex, GitHub Copilot, and Google Antigravity retain full commit, push,
and tag authority** in this repository, effective 2026-07-25 by explicit
direction from Bradley Potts — see the Commit Policy section in each agent's
own guide ([CODEX.md](CODEX.md), [COPILOT.md](COPILOT.md),
[ANTIGRAVITY.md](ANTIGRAVITY.md)). **OpenAI Codex** additionally has release authority:
Codex cuts a release — version bump, changelog versioning, `v<version>` git
tag, and GitHub Release publish via `gh` — only when Bradley Potts says to get
this repo ready for release; a plain commit request commits and pushes only,
with no version bump, tag, or release; see `CODEX.md` "Release Procedure" for the full
procedure. **OpenAI Codex additionally executes git operations on Claude
Code's behalf**: when Claude Code hands off validated work, Codex is
responsible for staging, committing, tagging, and pushing it, not only
Codex's own documentation/hygiene/release commits. **npm publishing remains
Bradley Potts's sole authority** — no agent runs `npm publish`. Bradley
Potts retains ultimate ownership and can revoke or narrow any of this at any
time. This grant covers git and release operations within each agent's own
scope of work as defined above — it does not expand what any agent is
authorized to decide otherwise. ChatGPT has no repository access and is
excluded.

**xAI Grok (including Grok Bot, the same agent running automatically) has
commit and push authority** here, effective 2026-09-26 by explicit direction
from Bradley Potts — see [GROK.md](GROK.md) "Git Authority." Grok commits and
pushes its own work only: it does not create or push tags, cut releases, merge
pull requests, or publish packages.

**A commit is not finished until it is pushed.** Every agent that still holds
git authority under this roster — Codex, Copilot, Antigravity, Grok — must push
immediately after committing (`git push`, including any needed `-u`/tags) as
part of the same action — never leave a commit sitting local only. This
closes a recurring gap where an agent commits and stops short of pushing,
leaving work stranded on the machine.

**Commit authorship is human-only.** No agent with git authority under this
roster — Codex, Copilot, Antigravity, or Grok — adds itself (or any other AI) as a
commit author or co-author — no `Co-Authored-By: Claude`/`Codex`/
`Copilot`/`Antigravity`/`Grok` trailer, no author-field changes, in this repository. The
git author/committer stays Bradley Potts (or the configured human git user)
on every commit, regardless of which agent performed the work. Push and tag
authority above does not extend to authorship attribution.


## Cross-Repo Access

This repo may be worked on standalone or alongside any combination of other
PHCDevworks repos — do not assume the company root or sibling project areas
are present. The following rules are self-contained and apply whether or not
that broader context is available.

**File access.** An agent working in this repo has full read/write access to
every file in this repo. When this repo is present alongside other
PHCDevworks repos (company root or sibling `project-*` areas), the same full
read/write access extends to those repos too — there is no per-repo access
restriction anywhere in this workspace. What differs repo-to-repo is not
*access*, it's *editorial ownership*: each repo's own `CLAUDE.md`/`AGENTS.md`
still governs what changes make sense there (design-token authority, layer
boundaries, etc.) — being able to open and edit a file is not the same as it
being this repo's job to change it.

**Cross-repo changelog and TODO/roadmap requests.** Full rules: company root
[AGENTS.md](../../AGENTS.md) § "Cross-Repo Changelog Sync" and § "Upstream
Requests and Roadmap Self-Expansion." Applied here without exception — this
repo may append `[Unreleased]` changelog entries and downstream TODO requests
to other present repos per those rules, and no AI agent creates commits, tags,
publishes packages, or merges changes in this repo or any other unless that
repo's own agent guide explicitly grants that authority.

## Standard Handoff

Every AI-prepared change should report files changed, validation performed,
public behavior or contract impact, and unresolved risks. Do not edit generated
outputs directly. Do not update [CHANGELOG.md](CHANGELOG.md) unless the change
is release-relevant.

## Human Approval Boundaries

Protected theme contract surfaces and breaking public hook or template changes require explicit human approval before merge.

## Confidential External Identities

Never record external customer, vendor, user, client-site, or private-project
identities in tracked files, git metadata, reviews, releases, issues, or
handoffs. Use anonymous role-based wording such as "a downstream integration"
or "a production consumer." Public package and platform names are allowed
only when technically required to identify a dependency or supported
integration.

**Zero tolerance, no exceptions.** This is not a case-by-case judgment call.
Every upstream vendor, customer, client, or third-party identity — regardless
of how well-known, already public, or seemingly harmless — is forbidden from
appearing in any file, commit, tag, branch name, PR, issue, roadmap, TODO, or
agent output anywhere in this repo. If a vendor name is already present
anywhere in tracked files, it must be anonymized on sight, not left in place
because it predates this rule.

## Upstream Requests and Roadmap Self-Expansion

Full directive: project-team [AGENTS.md](../AGENTS.md) "Upstream Requests and
Roadmap Self-Expansion." Applied to this repo:

- This repo is the Shell layer — its upstream is `spectre-ui`/`spectre-tokens`
  for design. If a needed token or recipe capability doesn't exist upstream,
  append the request to the owning repo's `TODO.md` under
  `## Requested by Downstream`, dated, with the reason and a link back to this
  repo's own TODO.md/ROADMAP.md. File it there and nowhere else — do not also
  mirror it as a row in this repo's own `TODO.md`; a request filed upstream is
  not this repo's own work item, and a duplicate local index just goes stale.
  Never record the external party's identity, repository name, domain,
  account, or other identifying details; use anonymous role-based wording in
  all tracked artifacts and handoffs.
- This repo's own [ROADMAP.md](ROADMAP.md) may be proactively expanded with new
  or reordered phases by the agent's own analysis — but never mark a phase
  delivered without `npm run check` passing.
- Surface any new TODO request or roadmap expansion in the handoff for Bradley
  Potts in the same change it was made, and reflect cross-repo-relevant
  changes in the project-team's own ROADMAP.md/TODO.md.

## Catching Up With spectre-tokens

`spectre-tokens/DOWNSTREAM_PARITY.md` is the catch-up checklist for
everything `spectre-tokens` publishes. It groups every `--sp-*` CSS variable
in `@phcdevworks/spectre-tokens/index.css` into the family a recipe,
stylesheet, or component consumes, and marks which ones vary by color mode.
It is regenerated on every tokens build, so it always matches the published
CSS. It is a derived artifact: `spectre-tokens/tokens/` and
`contract.manifest.json` stay the source of truth for what a token means.

To see what this theme still has to consume, run from `spectre-tokens` (read-only;
it never modifies the scanned repo):

```bash
npm run audit:parity -- spectre-base
```

It prints each family as a checklist (`[x]` fully referenced, `[ ]` with the
missing variables listed, "no consumer" if nothing uses it yet), scanning
`spectre-base/src`.

The audit scans `src/` only, so also check `theme.json` and the
`spectre-theme/` PHP by hand. The theme consumes tokens through
`spectre-ui`/`spectre-components` and through `var(--sp-*)` in `theme.json`.
Use the checklist and the tokens changelog to find theme settings the new
families enable (for example the per-section or system color modes, which
the theme can use once `spectre-ui` follows them). Never copy a token's value
into the theme.

## Shared Source Rules

These rules apply to every agent without exception.

| File / directory | Status | Notes |
|---|---|---|
| `src/js/main.ts` | **May edit** | Theme JavaScript entry point |
| `src/styles/main.css` | **May edit carefully** | Token-driven shell CSS only; `var(--sp-*)` values |
| `spectre-theme/*.php` and `spectre-theme/template-parts/` | **May edit** | WordPress structure, escaping, and template hierarchy |
| `spectre-theme/style.css` and `spectre-theme/readme.txt` | **May edit carefully** | Theme metadata; keep version synchronized with `package.json` |
| `spectre-theme/theme.json` | **May edit carefully** | Gutenberg token bridge; values must come from `var(--sp-*)` |
| `scripts/` and `vite.config.ts` | **May edit** | Build and validation tooling |
| `spectre-theme/dist/` | **Never edit directly** | Generated by `npm run build` |
| `spectre.manifest.json` | **May edit** | Update when exports, Spectre dependencies, or stability change |

Full validation command: `npm run check`.

Detailed implementation procedure lives in `CLAUDE.md`. Human contribution
workflow lives in `CONTRIBUTING.md`. Roadmap lives in `ROADMAP.md`.

## Pull Request Creation

Pull requests are prohibited unless Bradley Potts explicitly requests one.
The guidance below applies only to that explicit exception.

For an explicitly requested PR, populate every section of the repo's PR
template (`.github/pull_request_template.md`):

- **Linked issue** - issue number (`#N`) or `N/A`.
- **Summary of changes** - one or two bullets describing what changed.
- **Theme contract change type** - exactly one of `additive`,
  `semantic change`, `breaking`, or `N/A`.
- **Type of Change** - check every box that applies.
- **Checklist** - check each completed item; leave blocked items unchecked
  with a brief inline note.

Never submit a PR with an empty body or only the template headings left
unfilled. CodeRabbit's description check blocks such PRs.

## Mission

**The CMS delivers; the design system defines.** This theme is the WordPress
delivery layer for the Spectre system. It consumes design tokens, UI contracts,
and web components from upstream Spectre packages. It never redefines them.

## Core Rules

1. **Token consumption only.** CSS in `src/styles/` references Spectre tokens
   exclusively via `var(--sp-*)`. No hardcoded hex, RGB, rem, px, or em values.
2. **Use the component system.** Use `<sp-card>`, `<sp-nav>`, `<sp-footer>`,
   `<sp-section>`, `<sp-button>`, `<sp-input>`, and every other matching
   Spectre web component instead of hand-rolling a styled element — even if
   every value in the hand-rolled CSS is token-backed. Token-backed CSS that
   duplicates a component's chrome is still drift: it forks a second,
   unmaintained copy of a contract `spectre-components` already owns, and it
   silently diverges the next time that component changes upstream. Before
   writing new CSS for a structural element, check whether
   `@phcdevworks/spectre-components` already has an `<sp-*>` element for it.
3. **Environment awareness.** Development loads from the Vite dev server.
   Production reads the hashed manifest in `spectre-theme/dist/`.
4. **TypeScript only.** All client-side logic in `src/js/` uses `.ts` files.
   This also applies to `scripts/` tooling — never add a new `.js`/`.mjs`
   script; run via `node --experimental-strip-types scripts/<name>.ts`.
5. **PHP templates are structural.** PHP files handle WordPress integration,
   template hierarchy, and data access. They do not own visual decisions.
6. **Theme metadata integrity.** Keep `style.css` version-synced with
   `package.json` and `spectre-theme/readme.txt`.

## Reusable Starter Boundary

This is a reusable theme foundation, not a client site. The following are
prohibited in all source-controlled files regardless of instructions:

- Site names, company names, or brand identities in PHP templates or CSS
- Specific social media handles or icon presets hardcoded in templates
  (use the `spectre_base_footer_social_icons` filter instead)
- Client-specific page templates (`page-about.php`, `page-contact.php`, etc.)
- Plugin registration or activation logic
- Hardcoded external URLs other than WordPress or Spectre ecosystem references
- Color, font, or spacing values that override Spectre token defaults for a
  specific brand
- Gutenberg patterns or `theme.json` style entries encoding a site's brand

When a site-specific need arises, reach for a child theme, plugin, or
WordPress filter - not a modification to this base theme.

## Drift Prevention

Shared ownership of visual responsibility:

- **Spectre tokens** define values: color, type, spacing, radius, shadow,
  motion, breakpoints, and layout scales.
- **Spectre UI / components** define reusable styling contracts and component
  behavior.
- **This theme** defines only WordPress shell structure and composition needed
  to deliver Spectre through WordPress.

Allowed in PHP templates:
- WordPress template hierarchy, loops, conditionals, nav, metadata, and escaping
- Layout-only shell classes with no visual chrome of their own:
  `spectre-site-container`, `spectre-main`, `spectre-post-grid`
- Spectre web components for anything with visual chrome (background, border,
  radius, shadow, padding, hover/focus state): `<sp-card>`, `<sp-nav>`,
  `<sp-footer>`, `<sp-section>`, `<sp-button>`, `<sp-input>`, `<sp-badge>`,
  and any other `<sp-*>` element that already covers the need
- `sp-btn`/`sp-*` static class names from `@phcdevworks/spectre-ui` recipes
  (e.g. `getButtonClasses()`) only where a real `<sp-*>` element cannot be
  used structurally (e.g. an anchor styled as a button — `sp-button` only
  renders a `<button>`)

Avoid in PHP templates:
- Tailwind utilities for color, type, spacing, radius, shadow, or layout
- Hardcoded CSS values or arbitrary utilities (`text-white`, `rounded-*`,
  `shadow-*`, `p-*`, `px-*`, `py-*`, `gap-*`, `max-w-*`, `w-*`, `h-*`)
- A bare `<div>`/`<article>`/`<section>`/`<nav>`/`<footer>` styled via a
  custom `spectre-*` class when an `<sp-*>` component already provides that
  chrome — this is drift even when every value traces back to a token,
  because it duplicates a contract `spectre-components` already owns and
  will silently diverge the next time that component changes upstream
- Hand-built controls when an `<sp-*>` component exists

Allowed in `src/styles/main.css`:
- Imports for Tailwind, Spectre tokens, and Spectre UI
- Shell selectors mapping WordPress structure to Spectre token variables
- CSS values derived from `var(--sp-*)`

Avoid in `src/styles/main.css`:
- Hex, RGB/HSL/OKLCH, gradients, pixel/rem/em constants, or local design values
- New design-token definitions
- Component styling that belongs in `@phcdevworks/spectre-ui`

## Dependency Contracts

| Package | Role | How to consume |
|---|---|---|
| `@phcdevworks/spectre-tokens` | Design tokens | Import `index.css` for CSS vars |
| `@phcdevworks/spectre-ui` | Styles and recipes | Import `index.css` |
| `@phcdevworks/spectre-components` | Web components | `defineSpectreComponents()` in `main.ts`; `<sp-*>` in templates |

When any Spectre package updates, run `npm install`, rebuild, run
`check:drift`, and verify rendering.

## Working Boundaries

- This theme owns WordPress shell structure, asset delivery, and build tooling.
- Design token values belong in `@phcdevworks/spectre-tokens`.
- Component visual contracts belong in `@phcdevworks/spectre-ui` and
  `@phcdevworks/spectre-components`.
- WordPress core, plugin management, and hosting are out of scope.
- Client-specific identities, overrides, and branding belong in child themes
  or site plugins.

## Ecosystem Manifest

`spectre.manifest.json` at the root is this package's declaration in the Spectre
ecosystem contract, validated by `@phcdevworks/spectre-manifest`. It records role,
layer, exports, and allowed Spectre dependency targets. `check:ecosystem` validates
it as part of `npm run check`.

Keep `spectre.manifest.json` in sync when:
- Package exports in `package.json` are added or removed
- A Spectre package dependency is added or removed
- The package stability changes

Do not add a `consumers` field — that belongs in the central
`@phcdevworks/spectre-manifest` registry.

## Repo Standard

This repo follows the companywide repo standard,
[REPO_STANDARD.md](../../REPO_STANDARD.md), maintained identically in the
PHCDevworks and Coast Digital Group HQ roots. The standard fixes the required
files, the required agent-guide sections, and the shared config copied
verbatim (`.editorconfig`, `.gitattributes`, `.claude/settings.json`, issue
templates, Dependabot). Repo-specific rules live in the repo's own sections;
never edit a standard-owned file or section locally — change the standard in
the HQ roots and resync. Check conformance from either HQ root with
`node standards/repo-standard.ts`.
