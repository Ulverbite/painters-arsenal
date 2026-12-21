# JavaScript refactoring — architecture and phase 1

**Baseline:** Design System v1.0.0, merge commit `a52a1a4c621b97bee8d01637d83b7e1f288822ef`.  
**Development branch:** `refactor/javascript`.  
**Date:** 2026-12-21.  
**Goal:** maintainable vanilla JavaScript; no intentional UI, catalogue, storage, privacy, or trade behavior changes. No new framework, build process or runtime dependencies.

## Inventory and dependency map

Before refactoring, `index.html` contained 334 lines / 32,005 UTF-8 bytes of application runtime in a single classic script, in addition to two small early-paint scripts. Separate `analytics.js` owns optional consent and analytics. `privacy.html` contains small page-specific scripts. Archived Design System examples and QA harnesses are not production application logic.

| Responsibility | Existing sources | Dependencies / boundary |
|---|---|---|
| Catalogue | BASE, ARTISTS, stable slug/IDs, records/groups/cards/index | Pure data and deterministic construction. Preserve order and legacy ID aliases. |
| Collection | counts, count/spare/stats, editCount/restoreCollection | Catalogue, storage transaction and validation, confirm, notify, render. |
| Persistence | STORAGE, refreshStored, save, recoveryRaw, Web Locks, storage event | localStorage, snapshots and parseBackup; preserve unsaved conflict and recovery behavior. |
| Collector | cleanCollectorName, load/saveCollectorName, readExportMetadata | Nickname storage and trade export/identity; sanitization unchanged. |
| Trading | tradeData, parseTrade, parseTradeMessage, parseTradeInput, Compare matching | Catalogue, collection counts, metadata; JSON v3 and pasted message parsing. |
| Presentation | renderStats, renderCatalogue, renderTrade, renderCompare, makeStepper, fillList | DOM, catalogue and collection; existing design-system classes and focus restoration. |
| Browser I/O | download, exportFile, readFile, copyTradeMessage | Blob/file APIs, crypto, clipboard/fallback and feedback. |
| Interaction/bootstrap | click/change/input/keydown handlers, tabs, filter chips, theme/search, startup | DOM and all runtime services. Keep order. |
| Separate startup/privacy | inline theme and font startup; analytics.js; privacy.html scripts | Early paint, consent lifecycle and separate page; outside phase 1. |

## Phase 1 — completed on development branch

- Extract the main classic script byte-for-byte to `js/app.js`; replace that single script block with `<script src="./js/app.js?v=1"></script>` at the same position, before `analytics.js`. It remains classic/synchronous on purpose: existing global function access and execution order are unchanged.
- `index.html` source: 63,128 → 31,144 UTF-8 bytes (50.7% smaller). The 32,005-byte script is now separate and independently cacheable. This is not a reduction in total transferred code and adds a script request; performance has not been benchmarked.
- All HTML markup, two early-paint scripts, CSS, Design System, analytics, privacy, catalogue IDs and persistent data contracts are unchanged.
- Added [current-checkout QA harness](../qa/regression.html), derived from the historical release regression harness. It resolves the application and styles relative to its own checkout, so future stages test their actual code rather than the pinned Design System release. Historical fixtures remain unchanged.

## Target structure — proposal for next phases

```
painters-arsenal/
  index.html                # markup and necessary early-paint bootstrap
  styles.css                # existing shared component styles
  design-system/            # existing design tokens, specs and archived QA
  js/
    app.js                  # composition, initialization and event bindings
    catalogue.js            # data, stable IDs, ordering
    collection.js           # collection state and pure operations
    storage.js              # persistence, transaction, recovery
    trade.js                # trade format, parsing and matching
    render.js               # DOM rendering and focus restoration
    browser-io.js           # downloads, file import, clipboard
    preferences.js          # nickname and theme
    feedback.js             # notifications and scroll focus
  analytics.js              # separate consent behavior; unchanged
  privacy.html
  qa/regression.html         # isolated current-checkout regression suite
```

Names are a proposed direction, not a requirement for a file per responsibility. Prefer cohesive modules with explicit exports/imports; do not introduce a framework merely for separation. ES modules must be verified with the production static host and preview MIME/CORS, cache strategy, loading order and existing QA fixture (it calls `window.notify`; use a narrowly scoped test interaction instead of retaining globals solely for tests). Avoid import cycles; pure domain logic must not access the DOM, storage or clipboard directly.

## Sequencing

1. **Extraction (done):** exact source equivalence and full current-checkout regression.
2. **Pure domain modules:** catalogue, normalization, validation, trade calculations; add deterministic tests comparing baseline and newly extracted behavior. Preserve 60 catalogue IDs, order and backup alias mapping.
3. **State and persistence:** isolate mutations, locking and storage recovery; re-run failure, cross-tab, and real backup/restore tests. No format/key change.
4. **UI and browser adapters:** isolate rendering, events, feedback and import/export with explicit dependencies. Preserve accessibility, keyboard focus, native controls, and clipboard fallback.
5. **Bootstrap and final QA:** verify both themes, mobile and desktop, native file picker/download/clipboard, cache behavior, privacy/consent. Review PR before merging. Do not promote the Design System version for a code-only refactor.

## Phase 1 QA (2026-12-21)

- Static: original inline JS and extracted `app.js` are exactly identical; `node --check` passed. Only the script inclusion in the HTML changed.
- Current-checkout regression on [pinned candidate 1580807](https://raw.githack.com/Ulverbite/painters-arsenal/15808079d88985c00155cc2f16ab9a6fe2d9b627/painters-arsenal/qa/regression.html): **24/24 groups passed in cloud Chromium**, 108 responsive geometries (36 partial-collection app + 54 collection extremes + 10 feedback/consent + 8 privacy), including long-message scroll eligibility. Backup and restore payload/cancel/confirm, parsing and matches, invalid inputs, legacy migration, storage/consent failures, focus, nickname, filters, theme and simulated cross-window events passed.
- Fixture isolates disposable collection state, substitutes confirmations/clipboard/storage, captures downloads and intentionally blocks live analytics. No production data was affected.
- Local headless Chromium could not start because its executable was missing; the passing browser suite was run on the pinned remote preview instead. Native picker/download and actual clipboard on the new candidate, independent desktop Safari/Firefox/Android and owner mobile smoke verification are still pending. No pixel-identical screenshot comparison or live telemetry certification is claimed.
- Production `main` and stable tag remain untouched.
