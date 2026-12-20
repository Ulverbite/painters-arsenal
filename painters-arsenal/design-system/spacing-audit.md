# Spacing audit — v0.2.2 → v0.3.0

This is a source inventory before normalization, including historical CSS rules that are overridden by the cascade. Counts are positive px occurrences in production `padding`, `margin` and `gap` declarations, not distinct rendered layouts. The root aliases and guide-only declarations were also normalized separately.

- 27 distinct positive values / 155 positive occurrences before normalization.
- 12 primitive spacing tokens after normalization: 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64 px.
- 0 is an intentional reset; `margin: -1px` on `.sr-only` remains an accessibility implementation detail rather than visual spacing.
- Control dimensions, border widths, stroke widths, font dimensions, radii, shadows and motion distances are outside spacing scope and retain their previous values.
- 34px and 38px are historical input padding calculations, not new primitive spacing steps. Their composed equivalents are 32px and 36px after the 14→12px padding normalization.
- Layout insets (toast, analytics panel and icon alignment) and guide-only spacing also use the scale. Analytics available width and max-height use matching inset tokens.

## Original values and mapping

| Before (px) | Occurrences in component CSS | After (px) | Reason |
| ---: | ---: | --- | --- |
| 1 | 2 | 2 | Align compact details |
| 2 | 4 | 2 | Retained; tokenized |
| 3 | 1 | 4 | Align compact details |
| 4 | 9 | 4 | Retained; tokenized |
| 5 | 2 | 4 | Align compact details |
| 6 | 13 | 6 | Retained; tokenized |
| 7 | 4 | 6 | Nearest suitable scale step; compact density |
| 8 | 20 | 8 | Retained; tokenized |
| 9 | 1 | 8 | Nearest suitable scale step; compact density |
| 10 | 14 | 8 | Nearest suitable scale step; compact density |
| 11 | 2 | 12 | Round toward readable breathing room |
| 12 | 18 | 12 | Retained; tokenized |
| 13 | 1 | 12 | Nearest suitable scale step; compact density |
| 14 | 10 | 12 | Nearest suitable scale step; compact density |
| 16 | 15 | 16 | Retained; tokenized |
| 18 | 4 | 16 | Nearest suitable scale step; compact density |
| 20 | 13 | 20 | Retained; tokenized |
| 22 | 4 | 20 | Nearest suitable scale step; compact density |
| 24 | 4 | 24 | Retained; tokenized |
| 28 | 3 | 24 | Nearest suitable scale step; compact density |
| 32 | 4 | 32 | Retained; tokenized |
| 34 | 1 | 12 + 20 = 32 (composed input inset) | Composed from padding and icon allowance |
| 36 | 1 | 32 | Nearest suitable scale step; compact density |
| 38 | 1 | 12 + 24 = 36 (composed input inset) | Composed from padding and icon allowance |
| 40 | 1 | 40 | Retained; tokenized |
| 48 | 2 | 48 | Retained; tokenized |
| 64 | 1 | 64 | Retained; tokenized |

## Responsive role aliases

| Alias | Desktop | 821–1100px | 541–820px | 361–540px | ≤360px |
| --- | ---: | ---: | ---: | ---: | ---: |
| `--workspace-gutter` | 32 | 24 | 20 | 12 | 12 |
| `--grid-gap` | 16 | 16 | 12 | 12 | 12 |
| `--card-padding` | 20 | 16 (was 18) | 16 | 16 | 12 |
| `--section-gap` | 24 | 24 | 20 | 20 | 20 |
| `--control-padding` | 12 (was 14) | 12 (was 14) | 12 (was 14) | 12 | 8 (was 10) |

The ≤350px arrangement introduced in v0.2.2 is retained. Changes apply to both themes.

## Original usage inventory

### 1px → 2
- `.brand-text: gap: 1px`
- `.tab-badge: padding: 1px 6px`

### 2px → 2
- `.nav-tabs: gap: 2px`
- `.stepper: padding: 2px`
- `.stepper: gap: 2px`

### 3px → 4
- `.recipe-title: margin-bottom: 3px`

### 4px → 4
- `.nav-tabs: padding: 4px`
- `.stat-card: gap: 4px`
- `.header-actions: gap: 4px`
- `.brand-pill: gap: 4px`
- `.nav-tab: gap: 4px`
- `.nav-tabs: gap: 4px`
- `.nav-tab: padding: 4px`
- `.stat-card--completion: gap: 6px 4px`

### 5px → 4
- `.status-pill: gap: 5px`
- `.creator-links a: gap: 5px`

### 6px → 6
- `.brand-pill: gap: 6px`
- `.tab-badge: padding: 1px 6px`
- `.stat-meta: gap: 6px`
- `.filter-chips: gap: 6px`
- `.match-chip: padding: 6px 11px`
- `.collector-field: gap: 6px`
- `.creator-section .creator-wordmark: margin: 0 0 6px`
- `.creator-section h2: margin: 0 0 6px`
- `.app-header-inner: column-gap: 6px`
- `.header-actions .btn:not(.theme-toggle): padding-inline: 6px`
- `.header-actions: gap: 6px`
- `.stat-card--completion: gap: 6px 4px`

### 7px → 6
- `.nav-tab: gap: 7px`
- `.btn: gap: 7px`
- `.chip: gap: 7px`
- `.nav-tab: padding: 0 7px`

### 8px → 8
- `.storage-recovery .trade-actions: margin-top: 8px`
- `.header-actions: gap: 8px`
- `.status-pill: padding: 0 8px`
- `.panel-title: gap: 8px`
- `.compact-list: gap: 8px`
- `.match-grid: padding-top: 8px`
- `.match-list: gap: 8px`
- `.recipe-card-top: gap: 8px`
- `.card-index: gap: 8px`
- `.app-footer details p: margin: 8px 0`
- `.peer-identity: gap: 8px`
- `.creator-links: gap: 8px 20px`
- `.creator-disclaimer,.creator-privacy: margin-top: 8px`
- `.creator-copyright: margin-top: 8px`
- `.filter-chips: gap: 8px`
- `.analytics-panel h2: margin: 0 0 8px`
- `.analytics-actions: gap: 8px`
- `.analytics-actions .btn: padding: 8px`
- `.app-header-inner: row-gap: 8px`
- `.toolbar-left: gap: 8px`

### 9px → 8
- `.header-actions .btn: padding: 0 9px`

### 10px → 8
- `.toolbar-left: gap: 10px`
- `.recipe-card-top: gap: 10px`
- `.recipe-card-bottom: gap: 10px`
- `.compact-row: padding: 10px 12px`
- `.trade-actions: gap: 10px`
- `.app-footer details: margin-bottom: 10px`
- `.overview-grid: gap: 10px`
- `.app-header-inner: gap: 10px`
- `.stat-card: padding: 10px`
- `.collector-field input: padding: 10px 12px`
- `.peer-identity: padding: 10px 0`
- `.creator-links: gap: 10px 16px`
- `.filter-chips .chip: padding-inline: 10px`
- `.analytics-panel p: margin: 0 0 10px`

### 11px → 12
- `.match-chip: padding: 6px 11px`
- `.toast: padding: 11px 16px`

### 12px → 12
- `.storage-recovery: padding: 12px`
- `.storage-recovery: margin-bottom: 12px`
- `.brand: gap: 12px`
- `.toolbar: gap: 12px`
- `.panel-head: gap: 12px`
- `.compact-row: gap: 12px`
- `.compact-row: padding: 10px 12px`
- `.match-label: margin-bottom: 12px`
- `.app-header: padding: 12px 0`
- `.catalogue-result: margin: 0 0 12px`
- `.app-header-inner: padding: 0 12px`
- `.app-main: padding: 18px 12px 40px`
- `.collector-field input: padding: 10px 12px`
- `.creator-links: margin-top: 12px`
- `.creator-section: gap: 12px`
- `.toolbar: row-gap: 12px`
- `.toolbar: margin-bottom: 12px`
- `.redgrass-section: margin-top: 12px`

### 13px → 12
- `.chip: padding: 0 13px`

### 14px → 12
- `.btn: padding: 0 14px`
- `.search-input: padding: 0 14px 0 38px`
- `.filter-select: padding: 0 34px 0 14px`
- `.card-grid: gap: 14px`
- `.panel-head: padding-bottom: 14px`
- `.trade-textarea: padding: 14px`
- `.stat-card: padding: 14px`
- `.trade-workspace: padding: 14px`
- `.trade-workspace: gap: 14px`

### 16px → 16
- `.nav-tab: padding: 0 16px`
- `.stat-card: gap: 16px`
- `.recipe-card: padding: 16px 18px`
- `.recipe-card: gap: 16px`
- `.panel-head: margin-bottom: 16px`
- `.empty-state: padding: 36px 16px`
- `.trade-box: gap: 16px`
- `.toast: padding: 11px 16px`
- `.trade-box,.surface-panel: padding: 16px`
- `.match-card: padding: 16px`
- `.creator-section: padding: 16px`
- `.creator-links: gap: 10px 16px`
- `.creator-section: gap: 16px`
- `.toolbar: margin-bottom: 16px`
- `.analytics-panel: padding: 16px`

### 18px → 16
- `.overview-grid: gap: 18px`
- `.recipe-card: padding: 16px 18px`
- `.app-main: padding: 18px 12px 40px`
- `.footer-meta: margin-top: 18px`

### 20px → 20
- `.app-header-inner: gap: 20px`
- `.stat-card: padding: 20px 22px`
- `.toolbar: margin-bottom: 20px`
- `.split-grid: gap: 20px`
- `.match-grid: gap: 20px`
- `.match-card: padding: 20px 22px`
- `.app-header-inner: padding: 0 20px`
- `.app-main: padding: 20px 20px 48px`
- `.trade-workspace: gap: 20px`
- `.creator-section: padding: 20px 24px`
- `.creator-links: gap: 8px 20px`
- `.filter-select: padding: 0 calc(var(--control-padding) + 20px) 0 var(--control-padding)`

### 22px → 20
- `.stat-card: padding: 20px 22px`
- `.surface-panel: padding: 22px 24px`
- `.trade-box: padding: 22px`
- `.match-card: padding: 20px 22px`

### 24px → 24
- `.surface-panel: padding: 22px 24px`
- `.trade-workspace: gap: 24px`
- `.creator-section: padding: 20px 24px`
- `.search-input: padding: 0 var(--control-padding) 0 calc(var(--control-padding) + 24px)`

### 28px → 24
- `.app-main: padding: 28px 32px 64px`
- `.overview-grid: margin-bottom: 28px`
- `.trade-workspace: padding: 28px`

### 32px → 32
- `.app-header-inner: padding: 0 32px`
- `.app-main: padding: 28px 32px 64px`
- `.app-footer: margin-top: 32px`

### 34px → 12 + 20 = 32 (composed input inset)
- `.filter-select: padding: 0 34px 0 14px`

### 36px → 32
- `.empty-state: padding: 36px 16px`

### 38px → 12 + 24 = 36 (composed input inset)
- `.search-input: padding: 0 14px 0 38px`

### 40px → 40
- `.app-main: padding: 18px 12px 40px`

### 48px → 48
- `.app-main: padding: 20px 20px 48px`
- `.app-footer: margin-top: 48px`

### 64px → 64
- `.app-main: padding: 28px 32px 64px`

## Verification

- Production positive literal px spacing declarations converted to primitives or responsive aliases; the negative screen-reader margin is preserved.
- All three app views across 8 simulated viewport widths (320, 360, 390, 430, 540, 820, 1024, 1280px), both themes, using embedded actual fonts: 48 combinations checked; no measured horizontal page or audited component overflow. These are Chromium visual checks, not physical-device or end-to-end backup/restore/trade functional certification.
