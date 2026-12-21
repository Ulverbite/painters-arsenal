# Input, Select & Textarea — component specification

**Status:** approved; implemented in development PR #3, not deployed. **Scope:** component audit B1–B4. [Interactive before/after review](form-review.html) · [Pinned preview](https://raw.githack.com/Ulverbite/painters-arsenal/ced4fa861adcaa908deef882ebcde70e76d029a6/painters-arsenal/design-system/form-review.html).

*Historical milestone specification; current v1.0.0 release status and final validation are recorded in [release QA](release-qa.md).*

## 1. Previous production baseline

All use 6px radius, input-bg, line-card border and shadow-inset; focused border uses focus-ring, and keyboard focus-visible has a 2px outline with 3px offset. Hover styling is not explicitly defined.

| Component | Current height | Desktop size / weight | Existing behavior |
| --- | ---: | --- | --- |
| Search input | 40px | 13px / 400 | Live search, leading icon, native clear affordance if available, empty/filled |
| Native select | 40px | 13px / 500 | Artist selection, native option list, trailing chevron, dynamic counts |
| Text input | 42px minimum | 14px / 400 | Optional nickname, max 40 characters, local persistence, spelling/autocorrect off |
| Editable textarea | 126px minimum | 13px / 400 | Paste message/JSON, vertical resizing, comparison on explicit action |
| Read-only textarea | 126px minimum | 13px / 400 | Generated trade message, text selection and copy; identical styling to editable area |

Existing mobile/coarse-pointer fields already use 16px text to guard against automatic focus zoom. Search/select padding uses responsive control-padding (12px default, 8px <=360px); nickname and textarea use 12px. No general disabled or invalid state. Trade parsing errors appear in a toast. The hidden file inputs and hidden status select are internal native controls, not visible design-system fields.

## 2. Approved shared field contract

One shared field base with Text Input, Search (leading icon), Native Select (trailing icon), Textarea and read-only state. Reuse existing typography, colour, shape and spacing tokens. Do not introduce a custom select or change the data model.

| Size | Minimum height | Horizontal padding | Desktop value text | Use |
| --- | ---: | ---: | ---: | --- |
| Small | 32px | 12px | 14px / 400 | Reserved for future compact desktop UI; none of the current inputs will shrink |
| Medium | 40px | 12px | 14px / 400 | Standard search/select and future single-line fields |
| Large | 44px | 12px | 14px / 400 | Nickname field and other larger/touch-oriented fields |
| Mobile/coarse pointer | 44px | 12px | 16px / 400 | All single-line fields at <=820px or coarse pointer, including Small→Large |
| Textarea | 128px minimum | 12px all sides | 14px / 400; mobile 16px | Editable and read-only, vertically resizable |

Keep labels 13px / 500 and helper/error text 12px / 400, label/helper gap 6px, line height 1.5 for field values. Leading/trailing functional icons are 16px with 8px icon-to-text gap; 12px edge inset and 36px field padding on icon side. Both icon slots are optional and align on the same baseline; no new visible clear button because native search retains its existing clear behavior. Search/select do not gain additional visible labels in the toolbar; preserve their accessible names. Keep 6px radius across all sizes; a text field uses shadow-inset rather than surface elevation.

Implemented uniform 14px Regular for the desktop field value (including the current medium-weight select). Keep the approved mobile 16px text, even at 320px. Desktop Search and Select stay 40px; nickname increases 42→44px; textarea 126→128px. On touch/narrow viewports Search and Select grow 40→44px instead of shrinking. Do not force 32px where mobile type would be constrained. Any button/field alignment adjustment must preserve the 320px layout and actual filter behavior.

## 3. State matrix

| State | Shared treatment | Applicability |
| --- | --- | --- |
| Empty | Placeholder uses ink-placeholder | Text input, search, editable textarea; native select has default option instead |
| Filled / Selected | ink-primary; selected option displayed | All visible fields |
| Default | input-bg; line-card; shadow-inset | All editable |
| Hover | border-strong | Enabled fields only |
| Focus | focus-ring border | All focusable fields |
| Focus-visible | 2px focus-ring outline + 3px offset | Keyboard focus; also retain the focus border |
| Read-only | ctrl-bg; ink-primary; no inset shadow; visible contextual label | Text and textarea; remain focusable, selectable and copyable; not the same as disabled |
| Disabled | ctrl-bg; ink-secondary; line-card; no inset; native disabled | Only unavailable controls; no hover or keyboard focus |
| Invalid | Theme-appropriate error border, inline error message, aria-invalid and aria-describedby; focus ring remains visible | Only real validation failures; not empty optional fields or zero search results |

Use `--field-error:var(--state-missing)` as the semantic validation alias, without introducing a new hue. Invalid treatment exists as a reusable CSS contract; existing trade parsing still reports errors via toast. The UI must not use colour alone for validation. No universal required/success state where the existing workflow doesn't require one. Native select does not have a read-only attribute; don't fake it. Implemented shared classes: `.field`, `.field-sm`, `.field-md`, `.field-lg`, `.field-area`, `.field-wrap`, `.field-leading`, `.field-trailing`, `.field-group`, `.field-label`, `.field-hint`, `.field-error`; current inputs keep native tags and original IDs.

| Token | Light | Dark |
| --- | --- | --- |
| input-bg | #f8fafc | #12171e |
| ctrl-bg | #e9eff4 | #1f2733 |
| ink-primary | #182431 | #f1f5f9 |
| ink-secondary / placeholder | #52637a | #8b9bb4 |
| line-card | #d1dce5 | #2b3544 |
| border-strong (hover) | #8195a9 | #415066 |
| focus-ring | #007a52 | #00e599 |
| field-error | #b91f48 | #ff5376 |

## 4. Implementation guardrails

- Retain native input/search/select/textarea semantics and all original IDs, accessibility attributes, nickname spellcheck/autocorrect/autocapitalize behavior and max-length limit, filtering, local storage, readonly copy, and parsing logic.
- Distinguish generated read-only trade message using a label/context and surface; don't disable it or prevent selection.
- Invalid is a design-system specimen, not new production validation logic. Keep existing trade error toast for now; inline trade validation is a separate behavior decision if approved.
- Review 320/360/390/820px layouts and long option text, keyboard, copy, resize, disabled/read-only, both themes, and native iOS zoom/tap behavior after implementation. No actual on-device validation yet.
- Preview checked at desktop Chromium: measured 32/40/44px single-line examples at 14px; mobile specimen 44px/16px; 12px padding without icon; no horizontal overflow at tested width. Native select, typed value, keyboard focus-visible, read-only and disabled attributes, dark/light switch checked. Fixed-state samples are illustrative; native and form controls use isolated demo values only. 

## 5. Implementation QA

- Tested 20 combinations: 320/360/390/820/1280px × dark/light × Catalogue/Compare. No measured horizontal overflow; all fields retained 6px radius, desktop 14px/mobile 16px value text, the expected 40/44px single-line heights and textarea minimum 128px.
- At 320px the search icon inset is 36px and other non-icon text insets are 12px; editable field elevation and read-only no-shadow verified.
- Functional checks: Gold search returned four matches; Angel Giraldez selection returned 12 cards; updating the nickname updated the generated read-only trade message; invalid pasted text retained the existing error toast. Test nickname and inputs were reset. Runtime JavaScript unchanged.
- [Verified actual application QA snapshot](https://raw.githack.com/Ulverbite/painters-arsenal/423e0910d1719562ed6bdf0c47dac2f119cce139/painters-arsenal/design-system/button-qa.html). Chromium simulated viewport testing only; native iOS/Android and final release regression are pending.
