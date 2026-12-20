# Painters Arsenal — Design System

**Version:** 0.1.0 · **Visual direction:** Wet Palette Studio · **Status:** first baseline, derived from the existing tracker.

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

### Typography

| Role | Family | Size / weight | Notes |
| --- | --- | --- | --- |
| Display / brand | Space Grotesk | 17px / 700 | 16px at ≤540, 15px at ≤360 |
| Stat value | Space Grotesk | 28px / 700 | 24px at ≤540; tabular figures |
| Recipe title | Space Grotesk | 14.5px / 600 | 1.35 line height; wrap long names |
| Panel heading | Space Grotesk | 16px / 600 | Trade box heading: 17px / 600 |
| Label & control | Plus Jakarta Sans | 13–13.5px / 500 | Input/select/textarea at 16px on ≤820px or coarse pointer |
| Artist / supporting | Plus Jakarta Sans | 12–12.5px / 400 | Allow wrap or overflow-wrap for long names |
| Status badge | Plus Jakarta Sans | 11.5px / 600 | Compact label, not a primary action |
| Stepper value | Plus Jakarta Sans | 13.5px / 600 | Tabular figures |

Fonts are self-hosted in [fonts](../fonts). Existing system fallback remains supported.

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

- **0.1.0** — Initial inventory of the existing Wet Palette Studio UI. Consolidated effective tokens into a runtime stylesheet; moved unchanged component rules into a shared stylesheet; added a specimen guide and maintenance checklist.
