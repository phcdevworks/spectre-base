# Spectre Base Theme Roadmap

`@phcdevworks/spectre-base` is the WordPress theme delivery layer of the
Spectre system. It provides a Vite-powered build pipeline, TypeScript entry
point, Tailwind CSS 4 integration, and a standard `spectre-theme` WordPress
directory that consumes `@phcdevworks/spectre-tokens` and
`@phcdevworks/spectre-ui` as upstream contracts.

Its job is to deliver Spectre through WordPress cleanly and without redefining
design-system contracts locally — not to own component structure, token
values, or plugin behavior.

This document tracks what's next. For what already shipped and why, see
[CHANGELOG.md](CHANGELOG.md) (release-by-release detail) and git history —
this file does not restate delivered work.

---

## Delivered Phases

| Phase | Summary | Status |
| --- | --- | --- |
| 1 | Foundation — Vite/TypeScript/Tailwind build pipeline, token/UI consumption, asset contract and drift checks, full WP template hierarchy, block editor support, Spectre Icons integration, CI | Delivered |
| 2 | WordPress.org readiness and agency DX — renamed to `spectre-base`, child theme generator, submission compliance pass, screenshot tooling | Delivered |
| 3 | Parent theme API — PHP hook API, `--sp-*` CSS namespace documentation, Child Themes README section | Delivered |
| 4 | Shell compatibility — Spectre Shell router evaluated for WordPress SPA-style navigation | Closed, not adopted |
| 5 | Spectre text contracts — templates converted onto `sp-text`; tokens bumped to `^4.0.0`, `spectre-ui` to `^3.0.0`, `spectre-components` to `^1.11.0` | Delivered (3.0.0) |
| 6 | WordPress content-flow contract — generic `sp-content-flow` wrapper around classic `the_content()` output; token-backed prose measure, `alignwide`/`alignfull` breakout, and `blockGap`-matching block spacing | Delivered (3.1.0) |
| 7 | Production layout dependency alignment — dependency ranges bumped to `spectre-tokens` `^4.5.0`, `spectre-ui` `^4.3.0`, `spectre-components` `^1.17.0`; child-theme docs updated to demonstrate generated layout utilities and the `inner-class` contract | Delivered (3.1.0) |
| 8 | Upstream contract corrections — dependency ranges confirmed at `spectre-tokens` `^4.7.0`, `spectre-ui` `^5.0.0`, `spectre-components` `^1.18.0`; removed the local container max-width override for the new `.sp-container--max-width-wide` utility; verified section-spacing layer precedence, inset-shadow utilities, on-dark/inverse role consumption, `sp-stack`/`sp-section` host display fixes, and the `sp-card` padding size scale all ship upstream with no local workaround left to remove | Delivered (3.1.0) |
| 9 | Heading size precedence — `functions.php` now post-processes the enqueued `global-styles` inline stylesheet to wrap it in `@layer wp-global-styles`, ordered below `components`/`utilities`, so an explicit `<sp-text level="h*" size="*">` recipe wins over the theme's unlayered `theme.json` heading defaults while raw editor-content headings keep the default scale | Delivered (3.1.0) |
| 10 | `sp-grid` ARIA row/cell semantics — resolution landed in `spectre-components@1.18.0`: `sp-grid` projects light-DOM children by moving the original nodes, so plain `role="row"`/`role="cell"` attributes on a consumer's own child markup already work with no component change; `spectre-components` added regression coverage confirming this rather than new API surface. Verifying whether a downstream comparison matrix can move onto `sp-grid` with this pattern remains that integration's own follow-up. | Closed (3.1.0), no theme change needed |
| 11 | Keyboard bypass navigation — every public template exposes one native main landmark, while the shared header provides a token-backed skip link verified for visibility and focus transfer in a live WordPress browser test | Delivered (3.2.0) |
| 12 | Deployable theme license boundary — `spectre-theme/` now carries its own `LICENSE.txt` (GPL-2.0-or-later) and `NOTICE.txt` (MIT attribution for bundled Spectre packages), independent of the MIT-licensed repository; `npm run package:theme` assembles a marketplace-ready `spectre-theme.zip`, and `npm run check:license` gates drift between repository and theme-package license metadata | Delivered |
| 13 | Child-theme heading precedence gap — `spectre_base_register_cascade_layers()` now unconditionally establishes the `wp-global-styles` cascade-layer order every request, independent of whether WordPress has global-styles content to wrap; a child theme's own global `h1`-`h6` CSS can opt into that same layer (documented in README.md "Adding custom shell styles") and reliably lose to an explicit `sp-text` size/variant recipe, closing the gap that previously forced child themes to restate typography against `[data-sp-text-native]` | Delivered |
| 14 | Header and footer extension seams — branding and primary-nav overrides, a header actions slot, an `edge-fluid-edge` three-region header layout with a container anchor for mega panels, a `spectre_base_main_start` hook inside every template's main landmark, footer `surface`/`appearance` filters on `spectre-components` 1.22.0, and a `spectre_base_icon` provider so social icons render without the spectre-icons plugin; a child theme can drop its `header.php`/`footer.php` forks and keep the skip link and landmark | Delivered (4.0.0) |
| 15 | 8px layout grid — `check:drift` fails on off-grid `sp-*` spacing utilities and `--sp-space-*` steps; off-grid editor spacing presets replaced; the rule, the `xl`–`4xl` layout steps, and `sp-section` `hero`/`attached` documented in README.md; dependency ranges at `spectre-tokens` `^4.12.0`, `spectre-ui` `^5.4.0`, `spectre-components` `^1.22.0` | Delivered (4.0.0) |
| 16 | Component coverage for child themes — core `core/quote` and `core/pullquote` on the `sp-quote` recipe with Accent rule and Statement block styles and a `theme.json` `settings.custom.quote.accent` hook; core `core/table` on the `sp-table` recipe (verified identical to `sp-table`); post content on the `layout.prose.flow` rhythm with list markers, captions, footers, and syntax colours from the Phase 17 roles; README child-theme guidance points at the shipped component options instead of internal selectors | Delivered (4.1.0) |
| 17 | Upstream alignment — dependency ranges at `spectre-tokens` `^4.19.0`, `spectre-ui` `^5.12.0`, `spectre-components` `^1.28.0`; `theme.json` `h1`–`h6` defaults read the mobile-first `--sp-heading-*` roles; core Table cells and captions on the 16px `md` preset; direct `--sp-font-*` uses moved one step up to keep their size under the Tailwind-matched scale; System colour mode set as `data-spectre-theme="system"` with no inline script; code blocks share the prose measure with paragraphs and tables; spectre-ui 5.5.0 blockquote workaround removed | Delivered (Unreleased) |
| 18 | Icons in WordPress — the theme bundle registers the Lucide set from `spectre-ui/icons` for the `sp-icon` it already defines, as a lazily fetched chunk loaded only on pages that render a Lucide `sp-icon`; a downstream integration can replace its hand-copied Lucide path table | Delivered (Unreleased) |

---

## What's Next

One upstream gap remains: in
`spectre-ui`, `.sp-prose > * + blockquote` outranks the heading-after flow
step, so `src/styles/main.css` restates that step for a quote directly after
a heading until `spectre-ui` fixes it.

The project is under active development, and new scope is planned
proactively, without waiting for a concrete need.

---

## Explicitly Out of Scope

- Token values or CSS redefined locally — consume from
  `@phcdevworks/spectre-tokens` and `@phcdevworks/spectre-ui`.
- PHP plugin logic — belongs in separate plugin repositories like
  `spectre-icons`.
- WooCommerce templates unless a proven product need emerges.
- Component structure or composition — belongs in `@phcdevworks/spectre-ui`.
- Client-specific identities, overrides, or branding in the base theme.
- A client-side router or SPA shell — this theme is server-rendered
  WordPress; richer interactivity belongs in Gutenberg blocks backed by
  Spectre Lit components, not client-side routing.
