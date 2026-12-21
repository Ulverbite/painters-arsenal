# Feedback & System Components — v0.11.0 proposal

**Status:** proposed for review, 21 December 2026. Runtime remains approved v0.10.0. Baseline: `d0d76a00d84518c42edd62506c3f7fb40b682993`. [Interactive before/after review](https://raw.githack.com/Ulverbite/painters-arsenal/e97630cf5fff6563dbaf96295d4bb83cb25a343c/painters-arsenal/design-system/feedback-review.html) uses the pinned baseline and isolated proposal overrides. It does not access collection storage, process consent choices, send analytics, or change privacy content.

## 1. Effective inventory

| Family | Current source and variants | Effective geometry / typography | Finding |
| --- | --- | --- | --- |
| Toast | `.toast`, `.toast.error`, `notify()`; information/success share neutral treatment; persistent error | P3 Medium 13px, 12×16px padding, radius 6, overlay shadow; fixed lower-right 24px, 12px mobile; 3500ms information/success | No width bound or explicit line height; same z-index and lower-right region as consent, which can hide the toast. |
| Storage status | `#save-state` (polite status) stored/saved, unavailable, conflict, unreadable | P4 12px in footer, secondary foreground | Critical status can be below fold. |
| Storage recovery | `#storage-recovery`; displayed when unreadable original exists; download original / start fresh | 12px padding, 8px action separation, radius 8; neutral border | Located after attribution in footer, despite collection edits being blocked. |
| Native confirmation | Browser `confirm()` for remove all copies, restore overwrite, replace unreadable data and start fresh | OS/browser controlled | No custom modal; preserve native confirm/cancel and preservation safeguards. |
| Analytics consent panel | `.analytics-panel`, `.analytics-status`; initial, reopened saved preference, unavailable storage, withdrawal/reload, cross-tab updates | max 390px, fixed lower-right 20px/12px mobile; radius 8, overlay shadow, 16px padding; H2 18/600, P3 13, 44px equal secondary actions (8px padding override) | Overlap with toast; text/status/choices need consistent rhythm; preserve equal prominence and nonmodal behavior. |
| Creator & partner | `.creator-section`, `.redgrass-section`, `.footer-meta`; logos, headings, links, disclaimer and privacy | 20×24px padding, mobile 16px; 16/12px image-to-copy gap, logos 144/112px, H2 18/600, P3 13, P4 12 footer, radius 8, surface shadow | Use shared panel padding and grid gap; preserve authentic logos, attribution and links. |
| Privacy notice | `privacy.html`; standalone article, saved theme, links, header and footer | Separate inline palette, 15px body, 28–36px H1, 20px H2, 20–36px article padding and 4px focus offset | Adopt canonical tokens, heading/paragraph scale and shape/elevation; preserve notice and all legal copy byte-for-byte, destinations, font-loading fallback and saved-theme behavior. |

## 2. Proposed common contract

| Pattern | Proposed specification |
| --- | --- |
| Toast | Neutral information/success and existing red error; no artificial success colour, icon, close action or loading variant. P3 Medium 13px / 1.5, 12px vertical/16px horizontal, radius 6, existing overlay shadow. Bound width 390px; long text wraps. Keep existing 3500ms vs persistent behavior, polite status semantics and message text. |
| Shared feedback region | Right/bottom 24px desktop, 12px mobile; 390px maximum width, 12px gap. Toast above Analytics when both visible. Respect viewport/safe-area insets, dynamic viewport height, independent overflow for short screens (ensure keyboard reachability); actual overlay cannot cover the other's controls. No scrim, no focus trap, no new shadow. Preserve hidden state and DOM focus behavior; ensure whole container does not intercept clicks outside visible panels. |
| Storage notices | Move existing unreadable-data recovery panel immediately above the overview. Persistent visible warning for conflict/unsaved/unavailable using existing state text; healthy storage status remains quiet in footer. Existing amber colour roles for warning, red for unreadable (reuse existing missing/spare background and colour tokens, semantic aliases if needed). 16px padding, radius 8, P3 13px/1.5 primary, 12px to actions; secondary buttons 40px desktop / 44px mobile, stack on narrow view. Use text not colour alone. Keep a single live status announcement; preserve existing safety flow and original data. Correct outdated directional wording only. |
| Confirmation | Native, unchanged; no custom replacement, destructive button style or fabricated modal introduced. Document actual prompts and expected outcomes. |
| Analytics | H2 18px Semibold; P3 13px/1.5; 16px panel padding, 12px vertical rhythm, 8px action gap. Equal 44px minimum-height secondary buttons, 16px inline padding; both can wrap and grow equally. Saved preference or withdrawal message appears in neutral surface, 12px padding, radius 6. Keep exact consent copy and choice logic, no default, no asymmetric styling or forced consent. |
| Creator/Partner | Existing 8px radius, surface shadow, authentic logos and external links. Shared panel padding 24/20/16px, panel gap 20/12px; image/content gap 16/12px, H2 18px and P3 13px; 8px heading-to-copy, 12px link-group separation; footer P4 12px. No new marketing copy. |
| Privacy notice | Import the existing canonical token stylesheet; use shared foreground/background, heading and paragraph roles, 28px H1 Bold, 18px H2 Semibold, P1 16px/1.5 reading text, P3 13px metadata, 10px brand subtitle. Keep 820px document shell; responsive workspace gutters; shared 24/20/16px article padding, radius 8, surface shadow, heading spacing 24/8px, body gaps 12px, focus ring 2px/3px. No changes to the content, external destinations, privacy practices or legal claims. |

No new size, radius, elevation or colour primitive. The visual proposal does not enact any runtime or consent change. The isolated examples contain illustrative application controls; real functionality remains in the existing app.

## 3. Proposal visual QA

- [Pinned comparison](https://raw.githack.com/Ulverbite/painters-arsenal/e97630cf5fff6563dbaf96295d4bb83cb25a343c/painters-arsenal/design-system/feedback-review.html): responsive iframe widths 320/390/540/820/1280px, heights 720/480/360px, both themes, four selectable views and representative overlay/recovery states. Native confirmation is documented rather than rendered.
- Measured 24 proposed specimens: four views × 320/390/1280px × light/dark at 720px height. No measured horizontal overflow or overlapping toast/consent among checked components; recovery appears above overview; fonts loaded. Privacy H1 28px, H2 18px, body 16px verified.
- Long error + consent status at 320px × 720/480/360px × light/dark: 6 additional cases; toast/consent retain 12px gap, equal-width consent actions (57px high when wrapped), no horizontal overflow. Short panels use independent scrolling; actual keyboard reachability, touch scrolling, zoom and safe-area behavior are follow-up regression tests.
- Visually inspected 390px overlapped/stacked state, 320px long state and recovery, mobile and desktop attribution and privacy measurements. Baseline toast is literally underneath consent in the overlap case.
- Preview has no application interactions, no native picker/dialog and no real privacy/analytics/collection actions. It is not runtime QA or an accessibility certification.

## 4. Implementation and regression plan after approval

1. Preserve all collection and analytics controller semantics. Consolidate only presentation/layout rules; change minimal markup and status visibility/placement where needed. Keep actual CSS cache references current; update token users, README, Style Guide and audit.
2. Actual browser QA: toast information/error timing, simultaneous nonmodal consent and toast, keyboard navigation/scroll/focus, all storage issues and recovery with disposable fixtures, cancel/confirm safety and original-data download, Backup/Restore, consent Allow/Decline/reopen/withdraw/cross-tab/failed storage with analytics network behavior verified in a controlled environment, privacy deep link and theme, 320–1280 and short-height/coarse-pointer/zoom. Do not send live analytics from specimen.
3. No production merge; physical-device verification and final release regression follow.
