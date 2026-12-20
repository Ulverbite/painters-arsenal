# Shadow & elevation audit — v0.4.0 → v0.5.0

**Status: approved and implemented in design-system v0.5.0; production merge pending.** The original [interactive current/proposed comparison](https://htmlpreview.github.io/?https://github.com/Ulverbite/painters-arsenal/blob/10337db177e0210e1055024ad040be5b23790bb5/painters-arsenal/shadow-qa.html) is retained as a historical comparison. The final implementation uses precisely the approved values below.

## Previous treatments (v0.4.0)

Nine production `box-shadow` declarations resolve to six effective treatments (four theme tokens and two literals). Two older declarations are overwritten. There are no separate `text-shadow` or CSS `drop-shadow` effects in the audited app or guide. Each box-shadow value below follows CSS order: X offset, Y offset, blur, optional spread, colour.

| Treatment | Light | Dark | Current use |
| --- | --- | --- | --- |
| `--card-shadow` | `0 2px 8px rgba(24,36,49,.05)` | `0 2px 8px rgba(0,0,0,.28)` | Stat and recipe cards, surface/trade/match panels, creator sections; recipe hover and guide colour swatches |
| `--owned-shadow` | `0 0 0 1px rgba(0,122,82,.08), 0 3px 12px rgba(0,122,82,.07)` | `0 0 0 1px rgba(0,229,153,.2), 0 4px 16px rgba(0,229,153,.08)` | Owned recipe cards, including hover; tinted ring plus glow |
| `--active-shadow` | `0 2px 6px rgba(0,122,82,.16)` | `0 0 14px rgba(0,229,153,.28)` | Active navigation tab (green elevation in light, glow in dark) |
| `--input-shadow` | `inset 0 1px 2px rgba(24,36,49,.04)` | `inset 0 1px 3px rgba(0,0,0,.45)` | Search, artist select, trade textarea and nickname input |
| Literal toast | `0 10px 30px rgba(0,0,0,.18)` | Same | Toast feedback |
| Literal analytics | `0 6px 28px rgba(0,0,0,.24)` | Same | Optional analytics consent panel |

### Overwritten historical rules

- `.nav-tab[aria-selected="true"]`: `0 1px 2px rgba(29,29,27,.06)` → replaced by `--active-shadow`.
- `.recipe-card:hover`: `0 4px 14px rgba(29,29,27,.04)` → replaced by `--card-shadow` or `--owned-shadow` for owned cards.

## Approved foundation (v0.5.0)

The visual depth should communicate a surface's elevation rather than collection status. Use two external elevation levels and one inset treatment; `none` is the absence of a shadow, not another elevation token. The geometry is the same in both themes; colour and opacity vary to suit their backgrounds.

| Token | Geometry | Light colour | Dark colour | Use |
| --- | --- | --- | --- | --- |
| `--shadow-surface` | `0 2px 8px` | `rgba(24,36,49,.05)` | `rgba(0,0,0,.28)` | All app cards, panels and creator surfaces, including owned state |
| `--shadow-overlay` | `0 8px 24px` | `rgba(24,36,49,.18)` | `rgba(0,0,0,.44)` | Toast and analytics; future floating menus/panels if appropriate |
| `--shadow-inset` | `inset 0 1px 2px` | `rgba(24,36,49,.04)` | `rgba(0,0,0,.45)` | Input controls |

### Implemented changes

- Keep the existing surface effect exactly as it is in both themes.
- Remove the green ring/glow from owned recipe cards. Retain the existing green `--owned-border`, checkmark, and Owned/+spare status labels; give the card the same elevation as all other recipe cards. Hover continues to use the regular surface effect.
- Remove the active-navigation shadow. Retain the existing selected state background and text and the focus-visible outline. The tab is selected, not elevated.
- Use one shared overlay effect for both toast and optional analytics. The dark opacity is intentionally higher to improve separation against dark surfaces.
- Consolidate the input inset geometry to 1px Y and 2px blur in both themes. Dark input blur changes from 3px to 2px; opacity stays the same.
- The runtime and guide now use the three tokens. The two obsolete literals and two overwritten historical declarations have been removed; all runtime shadow selectors are grouped by elevation. Keep existing typography, colors, radius, spacing, layout and collection logic unchanged.

```css
:root {
  --shadow-surface: 0 2px 8px rgba(24,36,49,.05);
  --shadow-overlay: 0 8px 24px rgba(24,36,49,.18);
  --shadow-inset: inset 0 1px 2px rgba(24,36,49,.04);
}
:root[data-theme="dark"] {
  --shadow-surface: 0 2px 8px rgba(0,0,0,.28);
  --shadow-overlay: 0 8px 24px rgba(0,0,0,.44);
  --shadow-inset: inset 0 1px 2px rgba(0,0,0,.45);
}
```

## Preview verification

The isolated QA snapshot uses the current v0.4.0 CSS and real embedded fonts; a Shadows dropdown toggles the proposal without changing theme, view or test collection. The current and proposed computed values of all six treatments were inspected in both themes at 1280px. The optional analytics panel was viewed in dark desktop and light at 390px. Toast values were inspected via computed styles (not a visual showing of a toast). This comparison was the design-decision snapshot; the approved runtime was subsequently verified in the final foundation review.

## Final QA

See [Foundation QA v0.5.0](foundation-qa.md) for the complete results and the final interactive app and guide snapshots. The draft branch implements the approved system; the production site remains unchanged.
