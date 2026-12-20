# Border radius audit — v0.3.0 → v0.4.0

This is a source inventory before consolidation, including overwritten component rules. Token references are resolved to their previous primitive values in the counts.

## Existing declarations

| Previous value | Declarations | Resolution |
| --- | ---: | --- |
| 4px | 2 | 4px / badge and stepper controls |
| 6px | 15 | 6px / controls; earlier nav container and badge overrides resolved to final 8px / 4px |
| 8px | 11 | 8px / surfaces |
| 10px | 1 | 6px / nickname field (already overridden) |
| 12px | 2 | 6px / compact row and textarea (already overridden) |
| 22px | 1 | 8px / trade workspace (already overridden) |
| 50% | 3 | 50% for circular dot / legacy monogram; 4px for stepper button (already overridden) |

**35 declarations covered 27 unique component selectors.** Six distinct numeric corner-radius values appeared in source, but actual component corners were already 4, 6 and 8px after the cascade. The 10px, 12px and 22px declarations and the stepper's old 50% declaration were overridden. Circular status dots and the unused brand monogram retain their intrinsic circular geometry.

## Original selector inventory

### 4px
- `.tab-badge,.status-pill` — `var(--radius-badge)`
- `.stepper-btn` — `4px`

### 6px
- `.nav-tabs` — `var(--radius-pill)`
- `.nav-tab` — `var(--radius-pill)`
- `.tab-badge` — `var(--radius-pill)`
- `.btn` — `var(--radius-btn)`
- `.search-input` — `var(--radius-pill)`
- `.filter-select` — `var(--radius-pill)`
- `.chip` — `var(--radius-pill)`
- `.status-pill` — `var(--radius-pill)`
- `.stepper` — `var(--radius-pill)`
- `.match-chip` — `var(--radius-pill)`
- `.toast` — `var(--radius-btn)`
- `.search-input,.filter-select,.trade-textarea,.collector-field input` — `var(--radius-btn)`
- `.stepper` — `6px`
- `.compact-row` — `6px`
- `.match-chip` — `6px`

### 8px
- `.storage-recovery` — `var(--radius-card)`
- `.stat-card` — `var(--radius-card)`
- `.recipe-card` — `var(--radius-card)`
- `.surface-panel` — `var(--radius-card)`
- `.trade-box` — `var(--radius-card)`
- `.match-card` — `var(--radius-card)`
- `.creator-section` — `var(--radius-card)`
- `.creator-emblem` — `8px`
- `.nav-tabs` — `8px`
- `.trade-workspace` — `8px`
- `.analytics-panel` — `8px`

### 10px
- `.collector-field input` — `10px`

### 12px
- `.compact-row` — `12px`
- `.trade-textarea` — `12px`

### 22px
- `.trade-workspace` — `22px`

### 50%
- `.brand-monogram` — `50%`
- `.dot` — `50%`
- `.stepper-btn` — `50%`

## New runtime radius groups

| Token | Meaning | Selectors |
| --- | --- | --- |
| `--radius-4` | 4px | `.tab-badge`, `.status-pill`, `.stepper-btn` |
| `--radius-6` | 6px | `.nav-tab`, `.btn`, `.search-input`, `.filter-select`, `.chip`, `.stepper`, `.compact-row`, `.trade-textarea`, `.match-chip`, `.toast`, `.collector-field input` |
| `--radius-8` | 8px | `.storage-recovery`, `.nav-tabs`, `.stat-card`, `.recipe-card`, `.surface-panel`, `.trade-workspace`, `.trade-box`, `.match-card`, `.creator-section`, `.creator-emblem`, `.analytics-panel` |
| `--radius-circle` | 50% geometric exception | `.brand-monogram`, `.dot` |

All effective radius selectors now live together in the shared component shape section of `styles.css`. The old `--radius-card`, `--radius-btn`, `--radius-pill` and `--radius-badge` names are removed; the visual guide uses the same three corner tokens. This consolidates the CSS without intentionally changing the visible shape of a component. The progress ring is an SVG circle and has no CSS border-radius token.

## Verification

- 35 app radius declarations consolidated into four grouped declarations; 27 unique component selectors retained.
- Browser comparison of computed radii for elements present in test UI before/after: 12 combinations (320 and 1280px × all three views × dark/light). No computed radius differences or measured horizontal overflow; additional light Catalogue at 390px passed. The test data contains a missing, owned and spare recipe, but not a populated trade match or the unused brand monogram. These are simulated Chromium viewport checks, not physical-device or end-to-end backup/restore/trade functional certification.
