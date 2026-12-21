# Painters Arsenal Design System v1.0.0

**Release notes · 21 December 2026**

First stable design-system baseline for the independent Painters Arsenal Collection Tracker by Ulverbite Miniatures. The release unifies the visual language without changing the catalogue, collection model or trade file formats.

## Foundations

- Light and dark theme foreground and surface colour roles.
- Shared typography using Space Grotesk and Plus Jakarta Sans: heading sizes 28/18/16/14px and six paragraph styles; 24px compact statistic exception.
- Shared spacing primitives 2/4/6/8/12/16/20/24/32/40/48/64px; responsive screen gutters and panel rhythm.
- Radius 4/6/8px and circle geometry where appropriate; three elevation roles (surface, overlay, inset), no green glow.
- Responsive layout down to 320px without further reducing font sizes.

## Components and states

All 30 inventoried component families have been reviewed; the approved patterns are implemented and illustrated in the [Style Guide](style-guide.html).

- **Actions:** Primary, Secondary, Icon and text/link treatments; buttons 32/40/44px with 12/12/16px horizontal padding.
- **Forms:** Input, Search, Select and Textarea shared sizing, desktop/mobile typography, focus, disabled and read-only treatment.
- **Selection:** Tabs and Filter Chips 40/44px; native Checkbox 20px with 44px touch label and rounded 4px focus ring; Stepper 32/44px.
- **Indicators:** 24px status/count badges, 8px dots, responsive 48/40/28px completion ring.
- **Composite layouts:** stat and recipe cards; panels, compact rows, trade boxes and matches, empty states.
- **Feedback/system:** toast and consent stack, storage warning/recovery, attribution panels and Privacy notice; existing native confirmation and consent semantics retained.

## Quality and compatibility

- Chromium: 24/24 final regression groups; 108 measured responsive geometries. No horizontal overflow or overlapping feedback in the measured checks.
- Native Backup/Restore and real clipboard Copy actions verified on disposable test data; reciprocal Compare and Clear verified.
- Project owner confirmed the mobile QA checklist on 21 December 2026.
- Compatible with existing collection backup v1 and trade export v3; no migration is required for this Design System release.
- The version promotion itself changes only documentation and version labels. No changes to collection/trade algorithms or consent decisions.
- No live telemetry testing, physical Android/desktop Safari/Firefox sign-off, or formal accessibility certification is claimed; see [QA report](release-qa.md).

## Maintenance

[Design System README and changelog](README.md) · [Component audit](component-audit.md) · [Final regression QA](release-qa.md)

Future work: JavaScript refactoring as a separate change with the regression suite as a baseline; further accessibility and cross-browser coverage.
