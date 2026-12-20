# Painters Arsenal — Design System

**Version:** 0.1.1 · **Visual direction:** Wet Palette Studio · **Status:** first baseline, derived from the existing tracker.

The design system is the living UI reference for the [Painters Arsenal Collection Tracker](https://tools.ulverbiteminiatures.com/painters-arsenal/). It describes the existing product, not a redesign. It belongs to the independent tracker by Ulverbite Miniatures; it is not an official Redgrass Creative design system.

## Start here

- [Visual style guide](style-guide.html) — theme-switchable examples using the same CSS as the application. Open via a local web server (not GitHub's file viewer).
- [tokens.css](tokens.css) — canonical, runtime CSS variables for light and dark themes, typography, shape, effects and responsive layout.
- [styles.css](../styles.css) — application component styles, shared by the visual guide.
- [Application](../index.html) — behaviour, HTML and rendered component markup; the source for exact interaction contracts.

The tracker defaults to dark and remembers the user's choice. Light and dark are equivalent first-class themes. Avoid introducing a third palette or one-off hard-coded colours. The legacy `--bg-dark*`, `--ink-on-dark*` and `--line-dark` variables are retained for CSS compatibility; prefer surface and ink roles for new work.

## Principles

1. **Collection first.** Make ownership, missing cards, duplicate quantities and completion easy to scan.
2. **Trade with confidence.** Distinguish sharing, importing, receiving and giving; never confuse a spare count with a total count.
3. **Compact but approachable.** Prioritise legible names, purposeful actions, responsive layouts and keyboard access over decorative clutter.
4. **Local-first and transparent.** Preserve the visible backup/restore flow, optional analytics choices, creator attribution and clarity about local browser storage.

## Foundations

### Colour and semantic tokens

Use semantic roles, not raw hex values, in component rules. Only the canonical file defines production values. The table is a human-readable snapshot; edit both when changing colours.

| Token | Light | Dark |
| --- | --- | --- |
| `--bg-page` | `#f1f5f8` | `#0e1116` |
| `--bg-surface` | `#ffffff` | `#181e26` |
| `--header-bg` | `#ffffff` | `#131820` |
| `--input-bg` | `#f8fafc` | `#12171e` |
| `--ink-primary` | `#182431` | `#f1f5f9` |
| `--ink-secondary` | `#52637a` | `#8b9bb4` |
| `--ctrl-bg` | `#e9eff4` | `#1f2733` |
| `--ctrl-hover` | `#dce7ef` | `#2b3544` |
| `--line-card` | `#d1dce5` | `#2b3544` |
| `--border-strong` | `#8195a9` | `#415066` |
| `--brand-mark` | `#007a52` | `#00e599` |
| `--action-hover` | `#006342` | `#35efb0` |
| `--state-owned` | `#007a52` | `#00e599` |
| `--state-owned-bg` | `#e2f6ec` | `rgba(0,229,153,.14)` |
| `--state-missing` | `#b91f48` | `#ff5376` |
| `--state-missing-bg` | `#fff0f3` | `rgba(255,83,118,.14)` |
| `--state-spare` | `#865400` | `#fbbf24` |
| `--state-spare-bg` | `#fff4d8` | `rgba(251,191,36,.16)` |
| `--focus-ring` | `#007a52` | `#00e599` |
| `--toast-error` | `#a61b3d` | `#a61b3d` |

**Status meanings:** Owned = green (quantity ≥ 1); Missing = red/pink (quantity = 0); Spare = amber (quantity ≥ 2, spare quantity = total − 1). A card with spares is still owned. Use text labels and quantities in addition to colour. Active navigation and filters use the action colour; selected filter-dot colour follows the action text, not the underlying status.

### Text colours by theme

Text colours are semantic foreground roles. Use the role appropriate to the content and its surrounding surface, rather than choosing a hue by appearance. Regular text must not use the disabled foreground; status colours are always paired with a label or quantity.

| Foreground role | CSS token | Light theme | Dark theme | Current use |
| --- | --- | --- | --- | --- |
| Primary text | `--ink-primary` | `#182431` | `#f1f5f9` | Page titles, card names, primary body text and values |
| Secondary text | `--ink-secondary` | `#52637a` | `#8b9bb4` | Labels, supporting text, inactive navigation and footer |
| Muted text | `--ink-muted` | `#52637a` | `#8b9bb4` | Artists, card index and stat denominator |
| Placeholder | `--ink-placeholder` | `#52637a` | `#8b9bb4` | Empty form fields and unloaded trader name |
| On action | `--action-ink` | `#ffffff` | `#0e1116` | Primary buttons, active tabs and selected filter chips |
| Owned / positive | `--state-owned` | `#007a52` | `#00e599` | Owned badge and trade-match labels |
| Missing | `--state-missing` | `#b91f48` | `#ff5376` | Missing badge and missing count |
| Spare | `--state-spare` | `#865400` | `#fbbf24` | Spare quantity badge |
| Brand / link hover | `--brand-mark` | `#007a52` | `#00e599` | Creator links on hover; emblem and theme icon |
| Toast text | `--toast-ink` | `#ffffff` | `#f1f5f9` | Informational and success toasts |
| Error toast text | Literal `#fff` | `#ffffff` | `#ffffff` | Explicit white foreground in .toast.error (both modes) |
| Disabled foreground | `--disabled-ink` | `#9aa8b8` | `#526177` | Disabled stepper icon, not ordinary readable text |
| Inverse foreground | `--inverse-ink` | `#ffffff` | `#0e1116` | Legacy brand monogram; retained compatibility |
| Progress text alias | `--progress-text` | `#182431` | `#f1f5f9` | Alias of primary text; completion currently uses --ink-primary |
| Selected tab badge | `--action-bg` | `#007a52` | `#00e599` | Legacy selected-navigation badge foreground; not present in current nav markup |

The first four roles are intentionally separate even though secondary, muted and placeholder currently resolve to the same value in each theme. This permits future accessibility or hierarchy adjustments without renaming component styles. Error toast foreground is currently a hard-coded white value in `styles.css`, not a new token. The inverse foreground and selected tab badge are compatibility roles; the progress alias resolves to primary text. See the [interactive specimens](style-guide.html#text-colours-title) for both actual theme colours side by side.

### Typography

Two self-hosted variable-font families are used in both modes:

- **Space Grotesk** (`--font-display`) — display and product headings, statistics and recipe titles; active weights 400, 600, 700.
- **Plus Jakarta Sans** (`--font-sans`) — interface controls, navigation, supporting text, labels and status badges; active weights 400, 500, 600, 700.

All sizes below are CSS pixels. Weight values are numeric CSS font weights. `normal` means the stylesheet does not prescribe a more specific value; browser/font metrics and inheritance apply. Responsive values document existing overrides rather than a new type scale. Font sizes of native inputs can also be affected by user/browser preferences. Typography is identical in both themes; only semantic text colours change.

Tabular figures are requested on statistics, panel count badges, card indexes and quantity steppers. The display face is inherited by the stat denominator and panel count badge. Actual control and contextual variants reuse the selectors below; this is a source inventory, not additional hard-coded production text styles.

#### Space Grotesk · display

| Role | Selector | Size | Weight | Line height | Letter spacing / case | Text colour |
| --- | --- | --- | --- | --- | --- | --- |
| Stat value | `.stat-value` | 28px → 24px at ≤540px | 700 | 1.15 | −0.02em | primary; missing uses missing |
| Creator / partner heading | `.creator-section h2` | 19px → 17px at ≤540px | 600 | 1.35 | −0.025em | primary |
| Brand name | `.brand-name` | 17px → 16px at ≤540px → 15px at ≤360px | 700 | 1.1 | −0.03em | primary |
| Trade box title | `.trade-box-title` | 17px | 600 | normal | −0.015em | primary |
| Analytics title | `.analytics-panel h2` | 17px | 600 | 1.3 | normal | primary |
| Panel title | `.panel-title` | 16px | 600 | normal | −0.015em | primary |
| Stat denominator | `.stat-value .stat-denom` | 16px | 400 | 1.15 inherited | −0.02em inherited | muted |
| Recipe title | `.recipe-title` | 14.5px | 600 | 1.35 | −0.01em | primary |
| Panel count badge | `.panel-title .tab-badge` | 11.5px | 600 | normal | −0.015em inherited | secondary |

#### Plus Jakarta Sans · interface

| Role | Selector | Size | Weight | Line height | Letter spacing / case | Text colour |
| --- | --- | --- | --- | --- | --- | --- |
| Trader name / empty identity | `.peer-identity span` / `.peer-identity.is-empty span` | 16px | 600 / 400 | 20px | normal | primary / placeholder |
| Nickname input | `.collector-field input` | 14px → 16px at ≤820px or coarse pointer | 400 | normal | normal | primary / placeholder |
| List empty state | `.empty-state` / `.match-empty` | 14px | 400 | normal | normal | secondary |
| Navigation tab | `.nav-tab` | 13.5px → 11.5px at ≤540px → 10.5px at ≤360px | 500 | normal | normal | secondary / primary hover / on action selected |
| Button | `.btn` / `.header-actions .btn` / `.analytics-actions .btn` | 13.5px; header 12px at ≤540px; analytics 13px | 500 | normal | normal | primary / on action |
| Search input | `.search-input` | 13.5px → 16px at ≤820px or coarse pointer | 400 (native regular) | normal | normal | primary / placeholder |
| Filter select | `.filter-select` | 13.5px → 16px at ≤820px or coarse pointer | 500 | normal | normal | primary |
| Stepper quantity | `.stepper-val` | 13.5px | 600 | normal | normal | primary |
| Compact row title | `.compact-row-title` | 13.5px | 500 | normal | normal | primary |
| Trade match label | `.match-label` | 13.5px | 500 | normal | normal | owned |
| Toast message | `.toast` / `.toast.error` | 13.5px | 500 | normal | normal | toast / white on error |
| Stat label | `.stat-label` | 13px | 500 | normal | normal | secondary |
| Filter chip | `.chip` / `.chip.is-active` | 13px | 500 | normal | normal | primary / on action |
| Form label | `.collector-field label` / `.collector-field-label` | 13px | 500 | normal | normal | primary |
| Trade textarea | `.trade-textarea` | 13px → 16px at ≤820px or coarse pointer | 400 (native regular) | 1.5 | normal | primary / placeholder |
| Trade information / match chip | `.trade-info` / `.match-chip` | 13px | 400 | normal | normal | secondary / primary |
| Creator, partner and analytics body | `.creator-section p:not(.creator-wordmark)` / `.analytics-panel p` | 13px | 400 | 1.6 | normal | secondary |
| Creator link | `.creator-links a` | 13px | 500 | 1.6 inherited | normal | primary / brand hover |
| Recipe artist | `.recipe-artist` | 12.5px | 400 | 1.4 | normal | muted |
| Card index / compact row artist | `.card-index` / `.compact-row-artist` | 12px | 400 | normal | normal | muted |
| Catalogue result | `.catalogue-result` | 12px | 400 | normal | normal | secondary |
| Collector help | `.collector-help` | 12px | 400 | 1.45 | normal | secondary |
| Footer / privacy / recovery copy | `.app-footer` / `.privacy-settings-link` / `.storage-recovery` / `.creator-privacy strong` | 12px | 400 / 600 strong | 1.6 | normal | secondary; primary for strong, recovery and hover |
| Status badge | `.status-pill` | 11.5px | 600 | normal | normal | owned / missing / spare |
| Physical card total | `.physical-total` | 11.5px | 400 | normal | normal | secondary |
| Creator wordmark | `.creator-section .creator-wordmark` | 11px | 700 | 1.6 inherited | 0.095em, uppercase | secondary |
| Brand subtitle | `.brand-subtitle` | 9px | 700 | 1.05 | 0.08em, uppercase | secondary |
| Analytics link / status | `.analytics-panel a` / `.analytics-panel .analytics-status` | 13px | 400 | 1.6 inherited from paragraph / explicit on paragraph | normal | primary |

**Compatibility / inherited defaults:** The unused historical `.brand-monogram` style is Plus Jakarta Sans, 11px / 700, −0.02em tracking with `--inverse-ink`; it is not shown in the live header. A `.tab-badge` would inherit Plus Jakarta Sans if nested in a navigation tab; current rendered panel badges inherit Space Grotesk. Unstyled body text inherits the browser base size (normally 16px), regular weight and normal line height from `html`; the tracker does not define a separate body-size token. The self-hosted font definitions and system fallback are in [fonts](../fonts).

### Shape, space and elevation

| Foundation | Existing value / token |
| --- | --- |
| Cards, panels | 8px · `--radius-card` |
| Buttons and input fields | 6px · `--radius-btn` |
| Segments / chips / stepper | 6px · `--radius-pill` (legacy name; not circular) |
| Badge, stepper button | 4px · `--radius-badge` (stepper currently fixed CSS) |
| Workspace max width | 1240px, includes gutters |
| Shared grid rhythm | `--grid-gap`, `--card-padding`, `--section-gap`; see responsive table |
| Button / filter control heights | 38px standard button; 40px filter/input; 42px minimum nickname field |
| Card shadow | `--card-shadow` |
| Owned card border and shadow | `--owned-border`, `--owned-shadow` |
| Active navigation shadow | `--active-shadow` |
| Inset form shadow | `--input-shadow` |

Do not treat every historical fixed CSS value as a reusable design token. Standardise new values where appropriate, and document exceptions rather than silently changing existing screens.

### Responsive layout

| Viewport width | Overview columns | Catalogue columns | Gutter | Grid gap | Card padding | Section gap |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| >1100px | 4 | 4 | 32px | 16px | 20px | 24px |
| 821–1100px | 2 | 2 | 24px | 16px | 18px | 24px |
| 541–820px | 2 | 2 | 20px | 12px | 16px | 20px |
| 361–540px | 2 | 1 | 12px | 12px | 16px | 20px |
| ≤360px | 2 | 1 | 12px | 12px | 12px | 20px |

Overview, catalogue and toolbar share the workspace grid. At ≤1100px the search and set selector remain paired above filter chips. At ≤820px the header places navigation on a new row and split/match panels stack. At ≤540px the catalogue becomes a single column; the two-column overview remains. Additional compact header adjustments occur at 420px, 360px and 350px. Avoid horizontal overflow at long text and narrow screens.

### Icons and motion

- Functional icons: generally 16 × 16px, 1.5px stroke; plus/minus use 2px stroke. Retain accessible text or an accessible label for icon-only buttons.
- Brand emblem: 32px desktop, 28px mobile; existing approved artwork, never recolour or replace outside the product's brand treatment.
- Control transitions typically 140–180ms; progress ring 450ms. Honour `prefers-reduced-motion`.

## Component inventory

| Family | CSS / markup | States or variants | Usage |
| --- | --- | --- | --- |
| Navigation | `.nav-tabs`, `.nav-tab` | Default, hover, selected, focus-visible | Catalogue, Wanted & Spares, Compare trades; ARIA tabs and panels |
| Button | `.btn`, `.btn-dark`, `.btn-white`, `.btn-outline`, `.btn-dark-subtle`, `.theme-toggle` | Primary, secondary, theme-icon; default, hover, active, focus | Legacy dark/white classes share the same semantic primary action |
| Statistics | `.stat-card`, `.stat-value`, `.progress-ring` | Collected, missing, spares, completion | Summary values update from live collection, no fixed catalogue size |
| Filters | `.search-input`, `.filter-select`, `.chip` | Empty/filled, default/active, hover, focus | Search titles/artists; choose set; all/owned/missing/spares |
| Recipe card | `.recipe-card`, `.recipe-card.is-owned` | Missing, owned, spare; hover | Title, artist, catalogue index, status badge, checkbox and stepper |
| Status badge | `.status-pill` | `.missing`, `.owned`, `.spare` | Always label status/count; distinguish card quantity from spare quantity |
| Quantity stepper | `.stepper`, `.stepper-btn`, `.stepper-val` | Minus/plus; disabled minus at zero; hover/focus | Never below zero; 28px buttons, 34px at ≤540px |
| Panels & lists | `.surface-panel`, `.panel-head`, `.compact-row`, `.empty-state` | Wanted, spares, empty, scrollable | Compact list rows align; preserve actionable empty states |
| Trade desk | `.trade-box`, `.trade-textarea`, `.collector-field`, `.peer-identity`, `.match-card` | No trader, imported trader, no matches, matches | Share, import/compare and two directional match results |
| Feedback | `.toast`, `.toast.error`, `.storage-recovery` | Success/info, error, recovery | Clear, actionable feedback without using colour alone |
| Footer & privacy | `.creator-section`, `.redgrass-section`, `.analytics-panel` | Attribution, analytics allow/decline, settings | Keep independent-product disclosure and equal consent choices |

The visual guide contains representative specimens, not a second application and not an exhaustive interaction test.

## Accessibility and quality

Existing behaviours to retain: keyboard-visible 2px focus ring with 3px offset, labeled controls, ARIA tabs, restored focus when collection cards rerender, reduced-motion support, readable text in each theme, mobile form type at 16px, and readable status labels.

Review both theme modes and all three views at desktop (1440px), intermediate (1024/820px), mobile (390px), and narrow (320–360px). Check:

- Empty, owned and spare recipe cards; long titles/artists and multi-digit quantities.
- Tab selection, keyboard order, focus after changes, and filter/empty state.
- Backup/Restore and share/compare success/failure; no effect on existing browser data.
- No horizontal scroll, clipping, hidden actions, or unexpected reflow at theme/view changes.
- WCAG AA text contrast (4.5:1 normal text; 3:1 large text); non-text contrast and touch target sizes, including native checkbox, stepper and compact header.
- Analytics choices remain equally prominent and independent of tracker access.

**Known baseline follow-ups:** the source contains historical overridden rules, name `--radius-pill` no longer describes the shape, component-specific spacing remains fixed, and some small action targets require a dedicated accessibility audit. This baseline does not claim WCAG conformance.

## Change workflow

1. Use this file and the visual guide before designing a new feature or changing UI.
2. Update the semantic token once in `tokens.css` (both modes where applicable); favour existing component classes and patterns.
3. Add a new component/state only if needed. Extend `styles.css`, its specimen and the inventory together.
4. Check the regression checklist above, then open a PR identifying changed tokens, affected screens and intentional visual differences. Keep collection/storage logic separate from design-system changes.
5. Update the version and changelog for meaningful changes. When production CSS conflicts with this documentation, reconcile the difference before relying on it; never duplicate values in app-only overrides without recording the reason.

## Changelog

- **0.1.1** — Expanded theme-specific foreground roles and added a comprehensive CSS-derived typography inventory, with live visual specimens for each role. No runtime styling or token values changed.
- **0.1.0** — Initial inventory of the existing Wet Palette Studio UI. Consolidated effective tokens into a runtime stylesheet; moved unchanged component rules into a shared stylesheet; added a specimen guide and maintenance checklist.
