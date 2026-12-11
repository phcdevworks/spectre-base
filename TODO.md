# Spectre Base Theme Execution Todo

Phases 1 through 17 are delivered — see [ROADMAP.md](ROADMAP.md) for the full
delivery history and [CHANGELOG.md](CHANGELOG.md) for release-by-release
detail.

## Requested by Downstream

- **`sp-stack` silently swaps an unknown `gap` for `md`.** `gap="xs"` is not
  in the stack's gap list (sm through 4xl), so `willUpdate` resets it to the
  `md` default (1rem) with no console warning, and title/subtitle pairs
  rendered 16px apart. Either add an `xs` stack gap (title and subtitle
  pairs want one tighter than `sm`) or warn on an invalid value. The
  downstream component contract check would have caught it but reports the
  contract as unavailable. A downstream child theme switched to `gap="sm"`
  plus `leading="tight"` on the `sp-text` pair; no workaround CSS.

- **`sp-list-group` has no way to drop item inline padding.** `flush`
  removes the group's border and radius, but `.sp-list-group__item` keeps
  `padding: var(--sp-space-8) var(--sp-space-16)`, so inside a padded card
  every row sits 16px in from the card's heading. Add an option (e.g.
  `inset="none"` or making `flush` also zero the items' inline padding) so a
  list group can align with surrounding content. A downstream child theme
  replaced its sidebar list groups with a plain list and `sp-divider` until
  this ships.
- **Prose blockquote rule leaks into `sp-quote`.** `.sp-prose blockquote`
  (utilities layer) matches the `blockquote.sp-quote__text` that `sp-quote`
  renders, so an `sp-quote` inside prose gets the prose rail and text colour
  on top of its own accent (two bars). Scope the prose rule to skip it, e.g.
  `.sp-prose blockquote:not(.sp-quote__text)`. The child theme carries a
  temporary `.sp-prose .sp-quote__text` reset until this ships.
- **Browser autofill hides `sp-input` states.** When Chrome autofills a
  field (`:autofill` / `:-webkit-autofill`), its own light-blue fill paints
  over `.sp-input--success` and `.sp-input--error`, so on a lead form the
  autofilled name fields stay blue while every typed field turns green. The
  state classes resolve correctly; only the paint is lost. `sp-input` needs
  autofill handling that keeps the state colours, e.g. an inset box-shadow
  in `--sp-component-input-role-bg-*` plus a long `background-color`
  transition on `:autofill`, and the matching border colour. A downstream
  child theme carries no workaround (it would mean styling component
  internals).
- **Components cause layout shift before they upgrade.** The component
  bundle is a classic script at the end of `<body>`, so on a throttled load
  every `sp-*` element paints undefined first (inline, no padding, no gap)
  and then jumps to its rendered size. A downstream home page measured 0.94
  CLS on desktop. Loading the bundle earlier is not a fix: components that
  upgrade before their children are parsed drop the projected content. Each
  layout-bearing component should ship a `:not(:defined)` rule in the
  library CSS that reserves its rendered box from the same tokens:
  `sp-nav` (block padding and accent border), `sp-stack` and `sp-grid`
  (display and gap per attribute), `sp-section` (hero and spacing padding),
  `sp-container` (gutter and max width), `sp-text` (size per `size`
  attribute), `sp-button` (control padding and line height), `sp-dropdown`
  (panel hidden), and `sp-logo-cloud` (row height). The child theme carries
  scoped copies of these under "UPSTREAM WORKAROUND" comments in
  `style.css` until this ships.
- **No way to turn off the cta button's shadow.** `variant="cta"` sets
  `box-shadow: var(--sp-component-button-cta-shadow)` and there is no
  `sp-shadow-none` utility for `inner-class`, so a flat blue button is not
  possible. A downstream child theme repaints `variant="secondary"` in its
  brand blue (beside its existing action-colour button) as the workaround.
  Add `sp-shadow-none`, or a flat cta option.
- **Small heading weight.** `--sp-heading-h4-weight`, `-h5-weight` and
  `-h6-weight` are 600 while h2 and h3 are 700, so at 24px and below the
  small headings read light beside the larger ones, most of all as card
  titles. Raise h4-h6 to 700 (`--sp-font-weight-bold`). A downstream child
  theme sets `.sp-heading--h4/5/6` and `.sp-prose :is(h4, h5, h6)` to the
  bold token under an "UPSTREAM WORKAROUND" comment until this ships.
- **Gradient background utility.** The tokens ship `--sp-gradient-action`
  but nothing paints it: there is no `sp-bg-gradient-*` utility and no
  component variant that uses it. A downstream child theme needs it for
  brand panels (resource CTA covers, a stat tile, a case study figure panel)
  and carries a child-owned utility that applies
  `var(--sp-gradient-action)` under an "UPSTREAM WORKAROUND" comment in
  `style.css`. Add `sp-bg-gradient-action` (and one per gradient token) to the
  utilities layer, layered over the element's solid background so it degrades
  to the brand colour.
- **Icon box has no icon-size option.** `sp-icon-box` sizes any projected
  SVG at `1em` of the box's own font size (16px at `md`), and the SVG's
  `width`/`height` attributes are ignored, so a 48px box always holds a 16px
  glyph. Add an `icon-size` attribute (`sm` / `md` / `lg`, from the space
  tokens) or scale the glyph with the box size. A downstream child theme
  sizes its projected SVGs under feature-card and case-study stat selectors
  in `style.css` (32px and 24px) until this ships.
- **Ship an icon set.** Components take icons as projected SVG, and there is
  no shared set, so a downstream child theme keeps a temporary table of
  third-party outline-icon paths in a PHP helper. Ship an icon set (or a
  documented outline-icon integration) that renders icons with `fill="none"`,
  since the icon box fills any SVG that does not declare it.
- **Icon box has no brand variant.** The variants map to status colours and
  button roles; the nearest to the brand blue is `info`, which resolves to
  `--sp-badge-info-text` (a darker sky). A downstream child theme sets the
  glyph colour on its own projected SVG under a stat-tile selector. Add a
  `brand` (or `primary` in the brand scale) variant: brand-50 background,
  brand-600 glyph, with a matching dark-mode pair.
- **No soft background wash for heroes and section bands.** Downstream
  redesigns want a hero (and inset section bands) on a pale brand wash with
  a soft radial glow, fading to the page surface. Nothing in the tokens or
  `sp-section` expresses it, so a child theme would hand-write a
  `radial-gradient()` per page. Add a gradient token for it (e.g.
  `--sp-gradient-wash`) and a `background` option on `sp-section` / the hero
  section (`plain` / `wash`), built from the brand scale so it follows the
  token palette and dark mode. Decide whether this belongs to the system or
  stays a brand choice in each child theme.
