# JavaScript refactoring — architecture and phases 1–5

**Baseline:** Design System v1.0.0, merge commit `a52a1a4c621b97bee8d01637d83b7e1f288822ef`.  
**Development branch:** `refactor/javascript`.  
**Date:** 2026-12-21.  
**Goal:** maintainable vanilla JavaScript; no intentional UI, catalogue, storage, privacy, or trade behavior changes. No new framework, build process or runtime dependencies.

**Released 21 December 2026** via [PR #4](https://github.com/Ulverbite/painters-arsenal/pull/4). Earlier phase notes describe the checks outstanding at each handoff. See the [final release record](#release-gate-and-production-smoke-checklist) for their outcomes. Asset versions below refer to the refactor release.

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
    catalogue.js            # data, stable IDs, ordering, filtering (done)
    domain-utils.js         # shared limits/validation (done)
    collection.js           # collection state and pure operations (done)
    storage.js              # persistence, transaction, recovery (done)
    trade.js                # trade format, parsing and matching (done)
    render.js               # DOM rendering and focus restoration
    browser-io.js           # downloads, file import, clipboard
    preferences.js          # nickname and theme
    feedback.js             # notifications and scroll focus
  analytics.js              # separate consent module with explicit reload guard
  privacy.html
  qa/regression.html         # isolated current-checkout regression suite
```

Names are a proposed direction, not a requirement for a file per responsibility. Prefer cohesive modules with explicit exports/imports; do not introduce a framework merely for separation. Native ES modules are now verified in the pinned preview with the updated fixture; production host/cache and physical mobile verification remain release gates. The fixture uses a real invalid-backup path for long notifications; no test-only production globals. Avoid import cycles; pure domain logic must not access the DOM, storage or clipboard directly.

## Sequencing

1. **Extraction (done):** exact source equivalence and full current-checkout regression.
2. **Pure domain modules (done):** catalogue, normalization, validation, trade calculations; add deterministic tests comparing baseline and newly extracted behavior. Preserve 60 catalogue IDs, order and backup alias mapping.
3. **State and persistence (done):** isolate mutations, locking and storage recovery; re-run failure, cross-tab, and real backup/restore tests. No format/key change.
4. **UI and browser adapters:** isolate rendering, events, feedback and import/export with explicit dependencies. Preserve accessibility, keyboard focus, native controls, and clipboard fallback.
5. **Bootstrap and final QA:** verify both themes, mobile and desktop, native file picker/download/clipboard, cache behavior, privacy/consent. Review PR before merging. Do not promote the Design System version for a code-only refactor.

## Phase 1 QA (2026-12-21)

- Static: original inline JS and extracted `app.js` are exactly identical; `node --check` passed. Only the script inclusion in the HTML changed.
- Current-checkout regression on [pinned candidate 1580807](https://raw.githack.com/Ulverbite/painters-arsenal/15808079d88985c00155cc2f16ab9a6fe2d9b627/painters-arsenal/qa/regression.html): **24/24 groups passed in cloud Chromium**, 108 responsive geometries (36 partial-collection app + 54 collection extremes + 10 feedback/consent + 8 privacy), including long-message scroll eligibility. Backup and restore payload/cancel/confirm, parsing and matches, invalid inputs, legacy migration, storage/consent failures, focus, nickname, filters, theme and simulated cross-window events passed.
- Fixture isolates disposable collection state, substitutes confirmations/clipboard/storage, captures downloads and intentionally blocks live analytics. No production data was affected.
- Local headless Chromium could not start because its executable was missing; the passing browser suite was run on the pinned remote preview instead. Native picker/download and actual clipboard on the new candidate, independent desktop Safari/Firefox/Android and owner mobile smoke verification are still pending. No pixel-identical screenshot comparison or live telemetry certification is claimed.
- Production `main` and stable tag remain untouched.

## Phase 2 — Catalogue and Trade (completed on development branch)

**Runtime tested:** `90afe00e2ab52ce37f6ed507d9002211c59075cf` (2026-12-21).
- `js/catalogue.js`: preserved 60 card definitions, 24 group definitions, stable IDs, alphabetical order, index mapping, legacy collection-ID aliases and labels. Exposes pure `filterCatalogue({query,selected,status,count})`.
- `js/trade.js`: trade JSON v3 export, metadata reading, plain/quoted/fenced trade parsing, exact trade-message formatting and reciprocal matching. Takes collection count accessor as an explicit dependency; no DOM, file access or persistence.
- `js/domain-utils.js`: shared maximum count, object validation and collector-name normalization; no browser dependencies. Avoids circular imports and duplicate validation rules.
- `js/app.js` remains the controller/rendering layer for the next phase; reduced from 334 to 167 lines. The three modules provide explicit imports/exports rather than window globals. No new dependencies or build step; native module entry point `./js/app.js?v=2`.
- `analytics.js` now exports `initAnalytics(canReload)`, initialized **after** app startup. The explicit callback preserves the previous unsaved-collection, loaded-peer and pending-trade-text guards. Consent UI, policy, keys, behavior, opt-in and withdrawal remain otherwise unchanged. The two early-paint scripts remain inline. Module imports use versioned URLs: when editing an imported module in future, bump its URL in every importer and propagate asset-version changes through the entry point; verify stale-cache and MIME on production before merge.
- Rendering, CSS, Design System v1.0.0, localStorage keys, backup v1 and trade v3 formats remain unchanged. No catalogue data migration. No intentional UI changes. Previously archived QA remains pinned to earlier runtime.

### Phase 2 QA

| Check | Result |
| --- | --- |
| Pure domain tests (Node 24) | 11/11 PASS |
| Original catalogue data, stable IDs, group slots and index mapping (SHA-256 fingerprint of original data) | exact match |
| Baseline equivalence: 24 collection patterns × group/status/query combinations | 17,472 filter comparisons identical |
| Baseline equivalence: trade exports, formatted messages, parsed plain/quoted messages and reciprocal matching | 216 assertions identical |
| Current-checkout regression in cloud Chromium | 25/25 PASS |
| Responsive app, feedback and Privacy geometries | 108/108 PASS |
| Explicit consent guard | pending text, unsaved collection and loaded peer independently preserve data when analytics is withdrawn |
| Normal pinned application smoke | module entry point loaded, 60 cards, expected search result, both directions of Compare, Clear; test collection 33/60 and 3 spares unchanged |
| Source verification | GitHub files match the locally tested text |

Run tests from `painters-arsenal/` using Node 22+ (tested with Node 24, no package install):

```sh
node --test qa/domain.test.mjs
git show b5569748600b6aba6d5926c1ed149eb8480156b9:painters-arsenal/js/app.js > /tmp/pa-phase1-app.js
node qa/compare-baseline.mjs /tmp/pa-phase1-app.js
```

The comparator requires the exact trusted phase 1 blob SHA before evaluating the extracted original domain logic. The catalogue fingerprint is intentionally tied to the stable catalogue and should be updated only for reviewed intentional catalogue changes.

[Run the phase 2 browser QA](https://raw.githack.com/Ulverbite/painters-arsenal/90afe00e2ab52ce37f6ed507d9002211c59075cf/painters-arsenal/qa/regression.html) · [normal app preview](https://raw.githack.com/Ulverbite/painters-arsenal/90afe00e2ab52ce37f6ed507d9002211c59075cf/painters-arsenal/). The 25-group test includes the 24 prior groups and a new explicit reload-safety group. Long-error scroll stress uses the public Restore validation path, not a global notify function. Fixture substitutes browser storage, clipboard, downloads and confirmations; live analytics is blocked and no production data is used. Physical mobile QA, native file picker/download/clipboard, independent browser coverage, production module cache/MIME and performance verification remain final release gates.

**Next:** phase 3 — isolate collection mutations and persistent storage/locking/recovery with explicit state APIs. PR #4 remains draft and production unchanged.

## Phase 3 — Collection and Storage (completed on development branch)

**Runtime tested:** `4e958eae6f764dc2b03c2fcac3b6aed8f4c5e208` (2026-12-21).

### Boundaries

- `js/collection.js` (40 lines): pure factory for private collection counts, validated backup v1 parsing (legacy aliases preserved), bounded edit operations, snapshot, statistics and spare quantities. Replacement validates and defensively copies all data; callers cannot mutate state via a snapshot. No DOM, localStorage or browser dependencies.
- `js/storage.js` (115 lines): collection persistence, read/write/compare, conflict/unsaved state, Web Locks, Restore and preservation of unreadable originals. Injects collection, storage getter, lock provider, confirmation, clock and status/change/notice adapters; no DOM or direct browser-global dependencies. The same key `painters-arsenal.collection.v1`, backup type/version and raw serialization remain in use.
- `js/app.js` (100 lines, down from 167 in phase 2 and 334 in phase 1): binds browser APIs, renders storage state, listens for storage events and connects the service to Backup/Restore and existing consent reload guard. Collector nickname and theme preference access remains in the controller for the later preferences phase. No change to trade, catalogue, style or privacy policy. Entry point bumped to `app.js?v=3`.
- Explicitly retained synchronous fallback when Web Locks are unavailable, with reread and raw comparison. When a lock request is rejected or throws, fail closed with the existing error notice rather than writing without a lock. A fallback without Web Locks is **not** an atomic cross-tab transaction, and unrelated clients ignoring locks may still race.

### Intentional safety hardening (not just extraction)

1. **Restore race:** the original procedure classified data during refresh, then read the raw value again before confirmation. If the second read differed, the original code could use stale validation/confirmation decisions and overwrite new unreadable bytes. In a disposable-memory reproduction phase 2 overwrote that new raw value. Phase 3 records the classified raw value and aborts before confirmation if the second successful read differs (including first-read failure/second-read recovery). Existing post-confirmation and pre-save raw checks remain. The UI offers the newer recovery data when unreadable; retry is explicit.
2. **Recovery key collision:** preservation must never replace a previously saved unreadable original. Existing timestamp keys are unchanged; when a key is already occupied use an unused `.1`, `.2` etc. suffix. Failure to preserve original aborts before collection replacement.
3. **Lock errors:** synchronous exceptions as well as asynchronous lock rejection report failure without performing a collection mutation.

Normal operation, all user-facing messages and formats otherwise remain equivalent; no migration of collection or trade data. Existing recovery records are not rewritten.

### Phase 3 QA

| Check | Result |
| --- | --- |
| New Collection/Storage tests (Node 24) | 30/30 PASS |
| Existing Catalogue/Trade tests | 11/11 PASS |
| Full unit suite | 41/41 PASS |
| Phase 2 comparison: 24 collection patterns, 60 edits each, plus load/restore cancel/confirm/external refresh/unreadable recovery | 1,584 ordinary state transitions identical (snapshots, statistics, raw bytes, UI status, callbacks) |
| Targeted phase 2 defect reproduction | old code overwrites new corrupt bytes; new code aborts and retains raw |
| Current-checkout regression (cloud Chromium) | 30/30 groups PASS |
| Responsive app, feedback and Privacy geometries | 108/108 PASS |
| Additional browser groups | pre-confirmation read race/intermittent read, post-confirmation race, both recovery-write failure paths, simultaneous iframe edits, native localStorage/Web Locks |
| Native browser storage and locks | real localStorage in random QA namespace, real Web Locks, 3 concurrent operations, exact saved quantities, readback; test keys cleaned |
| Native Backup/Restore smoke (normal pinned preview, disposable 33/60 fixture) | actual JSON download: v1, 33 titles / 36 copies / 3 spares; add one copy to 37/4; actual file chooser import of downloaded backup, native confirmation, Restore success; reload 36/3; second native download verifies identical counts and type/version |
| Source verification | all seven phase 3 runtime/test files match locally prepared text; visual and other domain files unchanged |

Run from `painters-arsenal/` (Node 22+, tested with 24):

```sh
node --test qa/*.test.mjs
git show 6801ad5d97a1b644d0640f04409c794034d76c1c:painters-arsenal/js/app.js > /tmp/pa-phase2-app.js
node qa/compare-collection-baseline.mjs /tmp/pa-phase2-app.js
```

The comparator requires the exact trusted phase 2 blob SHA before evaluating original collection/storage code in an isolated VM. Test cases use generated data only. Browser regression uses synthetic shared state, explicit injected failure/race scenarios, substituted confirmations, clipboard and intercepted downloads. A separate real localStorage/Web Locks test uses disposable namespaced test keys. Native file picker and restoration were tested only on the known disposable preview fixture, never production.

[Run phase 3 QA](https://raw.githack.com/Ulverbite/painters-arsenal/4e958eae6f764dc2b03c2fcac3b6aed8f4c5e208/painters-arsenal/qa/regression.html) · [normal preview](https://raw.githack.com/Ulverbite/painters-arsenal/4e958eae6f764dc2b03c2fcac3b6aed8f4c5e208/painters-arsenal/).

**Remaining release gates:** actual clipboard on final candidate, physical mobile QA and independent browser coverage, functional/visual review of final UI adapter separation, production host module MIME/cache verification. Live analytics intentionally not tested. No claim of atomic behavior without Web Locks, no production data touched.

**Next:** phase 4 — UI rendering, browser I/O, preferences, feedback, and interaction wiring. PR #4 remains draft; `main` and stable Design System tag are unchanged.


## Phase 4 — presentation and browser adapters (2026-12-21)

The remaining controller is split into five small-purpose modules. `js/app.js` is now 39 lines (phase 1: 334; phase 2: 167; phase 3: 100). It composes services, keeps the transient peer comparison state and preserves initialization order plus the consent reload guard. Entry module version is `app.js?v=4`.

| Module | Responsibility |
| --- | --- |
| `js/render.js` | Catalogue, statistics, Wanted & Spares, comparison, artist filter options and focus restoration |
| `js/feedback.js` | Notifications and 3.5s informational timeout, persistent errors, scroll accessibility, storage status and recovery display |
| `js/preferences.js` | Theme toggle labels/persistence and normalized optional nickname; early theme paint remains in index.html |
| `js/browser-io.js` | Backup/export filenames, JSON Blob downloads, raw recovery export, file limits/import errors, clipboard API and fallback paths |
| `js/interactions.js` | Event binding, tab keyboard navigation, card edits, filters, import/restore actions, media query and storage events |

Injected dependencies preserve domain/browser boundaries. No new framework, dependency, collection schema, storage keys, catalogue IDs, trade v3 or backup v1 format changes. No styles or design tokens changed. Removed unused internal tab/group variables. Intentional defensive improvement: `readFile` awaits the supplied handler, so rejection from an asynchronous import/Restore handler is surfaced as the existing error notification rather than an unhandled rejection. Existing nickname write-failure behavior is preserved (in-memory, no added notice).

### Phase 4 QA

| Check | Result |
| --- | --- |
| Full Node unit suite | 56/56 PASS (15 new browser-adapter tests) |
| JavaScript syntax | All 10 modules PASS |
| Current-checkout regression (cloud Chromium) | 33/33 groups PASS |
| Responsive app, feedback and Privacy geometries | 108/108 PASS |
| Pinned Phase 3 vs Phase 4 render | 18/18: 320/390/1280 px × dark/light × three views; exact dynamic DOM, trade text, responsive labels, selected tab state, computed styles and component rectangles rounded to 0.5 CSS px |
| Clipboard (simulated denial) | Both legacy-copy/focus restoration and manual-selection/section-switch fallback PASS |
| Preference failures (simulated) | Theme/nickname remain active in memory; successful persistence retry survives reload |
| Native clipboard | Both Copy message and quick-copy put the exact expected text on the browser clipboard; prior clipboard text restored |
| Native JSON exports | Backup v1: 33 titles / 36 physical / 3 spares; trade v3: 27 wanted / 3 spares; nickname/type/version verified |
| Native Restore | Add one spare to disposable fixture, real chooser of actual Backup, confirm, restores 33/60 and three spares, second native Backup exact counts/type/version |
| GitHub source verification | All nine Phase 4 source/test files match prepared contents; main remains at v1.0.0 baseline |

The render comparator initially detected unequal iframe viewports (320 vs 316 px from the browser's default iframe border). The test viewport was corrected; no application styling changed. Matching DOM, computed styles and geometry is not a pixel-by-pixel screenshot comparison. Test data are isolated; live analytics is blocked in regression. Native operations used the known disposable preview fixture, not production.

[Run Phase 4 QA](https://raw.githack.com/Ulverbite/painters-arsenal/42f3686608dcd3bbd98d0e51556b855dee7657c0/painters-arsenal/qa/regression.html) · [normal preview](https://raw.githack.com/Ulverbite/painters-arsenal/42f3686608dcd3bbd98d0e51556b855dee7657c0/painters-arsenal/).

**Next phase:** final integration review, physical mobile QA and preview/deployment host checks. No change to production without explicit approval.


## Phase 5 — release candidate QA and integration review (2026-12-21)

The Phase 4 runtime files, HTML, CSS, fonts, catalogue and contracts have **not changed** in Phase 5. Only test coverage and this documentation were updated. The final candidate was tested on `refactor/javascript` against the Design System v1.0.0 baseline before merging.

### Architecture and dependency rules

- Entry point: `index.html` loads `js/app.js?v=4` (39 lines). It composes 11 other runtime modules including separate `analytics.js`. No build step, framework, third-party library or package dependency is required to run the tracker.
- `catalogue.js` and `domain-utils.js` are dependency-free. `collection.js` and `trade.js` depend on domain leaves. `storage.js` uses domain state and injected storage/lock/confirmation/callback adapters.
- `render.js`, `browser-io.js`, `preferences.js`, `feedback.js` and `interactions.js` are presentation/browser adapters; services are injected by `app.js`. `analytics.js` maintains the opt-in boundary and injected reload guard.
- `qa/architecture.test.mjs` enforces local versioned module references, reachability, no cycles, one version per imported module, allowed dependency directions and importability of non-entry modules in a DOM-free Node environment. The guard follows this project's static-import convention, not a general-purpose JavaScript parser.
- When changing a module, increment its import URL version **in every importer**, propagate version changes recursively through all affected ancestor importers, and increment the entry URL in `index.html` if affected. All references to the same module must resolve to a single versioned URL. Deploy the complete application tree, not individual stale script files.

### Final QA

| Check | Result |
| --- | --- |
| Unit suite (Node 24) | 61/61 PASS (5 new architectural tests) |
| Full regression on preview (Chromium) | 35/35 groups PASS |
| Responsive app, feedback and Privacy geometries | 108/108 PASS |
| Pinned Phase 3 vs final runtime render | 18/18 exact dynamic DOM, trade text, responsive labels, computed styles and component rectangles at 0.5 CSS px |
| Compatibility fallback test | PASS: Web Locks absent (sequential edit/Backup/Restore/reload), legacy matchMedia addListener, resize-event notice scroll focus |
| HTTP assets | 12/12 versioned module graph URLs served successfully with JavaScript MIME on GitHack preview |
| Preview cache headers | `max-age=60, public, stale-while-revalidate=60, stale-if-error=604800` (preview only, not production) |
| Native clipboard, file export/Restore | PASS in Phase 4; same runtime in Phase 5 |
| Physical iPhone Safari & Brave | PASS — Andrej confirmed add/edit, Backup → Restore, Copy message, Compare and theme switching in both browsers |
| Additional browser | Chromium automated; Safari physical cross-engine validation; Firefox not separately run |

An initial visual regression run sampled a responsive placeholder before both asynchronous media-query updates had completed. The harness now explicitly waits for the viewport and both expected placeholder values before comparison. The app code was unchanged. Web Locks fallback does not guarantee atomic concurrent writes. Mobile browser results are user-reported manual QA, not an automated cross-browser run. Live analytics delivery is not verified; no telemetry is sent by regression fixtures.

Run locally (Node 22+):
```sh
cd painters-arsenal
node --test qa/*.test.mjs
```

[Final regression](https://raw.githack.com/Ulverbite/painters-arsenal/75ad178dbe70891c3adc01fc3ac2d3cdca9c4fe0/painters-arsenal/qa/regression.html) · [Final application preview](https://raw.githack.com/Ulverbite/painters-arsenal/75ad178dbe70891c3adc01fc3ac2d3cdca9c4fe0/painters-arsenal/)

### Release gate and production smoke checklist

- [x] Architecture and source review; no external runtime dependencies or circular module imports.
- [x] Final unit, browser, responsive and compatibility regression.
- [x] Native Backup/Restore and clipboard using disposable preview data; physical Safari and Brave QA.
- [x] Preview host module HTTP/MIME/cache inspection.
- [x] **Merge and deployment.** [PR #4](https://github.com/Ulverbite/painters-arsenal/pull/4) merged into `main` on 21 December 2026 at [966bd23](https://github.com/Ulverbite/painters-arsenal/commit/966bd23a4ad49e3c3a4ca2490e83f801c76951c7). Production served `app.js?v=4`.
- [x] **Production modules.** All 12 versioned module URLs responded successfully with JavaScript MIME types and `Cache-Control: max-age=600`.
- [x] **Production regression.** All 34 executed groups passed. The pinned visual comparison ran on preview only. Isolated fixtures covered catalogue filters, invalid imports, Restore, data recovery, consent and responsive layouts.
- [x] **Production smoke.** Verified search, Wanted & Spares, clipboard copy, one match in each trade direction, theme switching and native downloads of Backup v1 and trade JSON v3.
- [x] **Collection continuity.** A disposable collection on the same production origin retained 2 of 60 cards, 58 missing, one spare and three physical copies across deployment. The exported backup preserved the exact card IDs and quantities without migration.

### Verification limits

The release record does not separately confirm cold versus warm reloads or nickname and theme persistence across deployment. The native Restore file picker was tested on the identical preview runtime. Firefox, live analytics delivery and dedicated performance measurements were not independently verified for this release.

### Rollback contingency

If a deployment or cache issue prevents modules from loading, identify the affected release and revert the responsible change if needed. Refresh cached assets while preserving browser collection data. Keep Backup v1 and trade JSON v3 compatible. For later startup recovery work, see [PR #5](https://github.com/Ulverbite/painters-arsenal/pull/5).
