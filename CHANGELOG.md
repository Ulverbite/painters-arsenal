# Changelog

Notable changes to Painters Arsenal Collection Tracker are documented here.

## [Unreleased]

### Added

- Added collector-confirmed Basic Fur (Trained to Paint) and Blue Armor (Lillegend Studio), bringing the tracked catalogue to 60 cards from 23 artists. Existing card identifiers and collection backup format are unchanged.
- Updated the 60-card sharing metadata and promotional artwork (versioned image URL).

### Fixed

- Alphabetised card titles consistently in the full catalogue and all artist/status/search views; recalculated displayed catalogue row numbers from the sorted list.

- Prevented automatic mobile browser focus zoom by setting search, artist filter, collector nickname and trade text fields to 16px on small screens and coarse-pointer devices. Manual pinch-to-zoom remains available.

## [1.0.0]

Initial release scope.

### Added

- Catalogue of 58 distinct tutorial cards from 23 artists, with artist, status and text filters.
- Collection dashboard, ownership checkboxes, quantity steppers and completion tracking.
- Wanted & Spares lists and shareable plain-text trade messages.
- Trade JSON export/import and pasted-message parsing, with optional collector nicknames and bidirectional matching.
- Local collection persistence and version 1 backup/restore support, including supported legacy title aliases.
- Collection recovery controls for unreadable browser storage, including original-data download and confirmed replacement.
- Cross-tab collection synchronisation, browser locking where supported and stale-write checks.
- Wet Palette Studio dark theme (default), coordinated light theme and persistent appearance settings.
- Original card-and-brush emblem, transparent SVG favicon and consistent functional SVG icons.
- Responsive layouts, keyboard navigation, improved focus handling, clipboard fallback and semantic heading.
- Creator attribution, independent-project disclaimer and privacy notice; Collection Tracker wordmark and matching browser title and sharing metadata; independent-project positioning retained.
- Documented checklist provenance and creator-confirmed origin of promotional miniature imagery.
- Redgrass acknowledgement card, locally hosted supplied logo and updated attribution following written permission on 16 December 2026.
- Custom domain, canonical URL, search metadata, Open Graph and Twitter/X metadata, and original 1200 × 630 social sharing image.
- Optional cookieless Cloudflare Web Analytics with explicit opt-in, equal consent choices, locally remembered preference and withdrawal through Privacy settings.
- Self-hosted Space Grotesk and Plus Jakarta Sans with original SIL Open Font Licences, and a dedicated privacy notice.
- Root sitemap.xml and robots.txt for search engine discovery.
- Project README and rights-reserved notice.

### Corrected during pre-release testing

- Catalogue names for Quick Purple Skin and Quick Pale Skin, while retaining stable identifiers and avoiding duplicate counts.
- Dashboard and filtered catalogue counts.
- Alignment of Wanted & Spares panels.
- Inconsistent icon weights and glyph alignment.
- Horizontal layout shifts when switching between workspaces of different page heights.
- Initial font-loading layout shifts and missing fonts in Brave; stable local-font startup.
- Mobile header wrapping after the branding update; Backup, Restore and theme controls grouped on one row.
- Stale-tab writes, accidental overwriting of unreadable stored data, keyboard focus loss and copying from a hidden workspace.

### Validation recorded

- 41 initial automated logic checks and 18 targeted regression checks passed during development, using isolated test data and simulated browser storage.
- Selected light and dark colour pairs were checked for contrast.
- User-confirmed browser checks, including resolution of the Brave desktop layout shift.
- Final Redgrass-acknowledged social artwork confirmed in Facebook, LinkedIn and Discord (Discord tested with a fresh URL); versioned image filename used to mitigate stale caches.
- 14 initial simulated analytics consent checks and 12/12 final consent regression checks passed.
- Five simulated font-startup checks passed.
- Creator-confirmed live analytics tests (5/5): no requests before consent or after decline, successful opt-in and withdrawal, and persisted preference.
- Cloudflare page-view reporting confirmed.
- Creator-confirmed mobile header alignment and final font-loading correction.
- SEO deployment succeeded; Google Search Console ownership verified and live URL inspection passed for sitemap and tracker. Sitemap processing and actual indexing remain unconfirmed.

These checks are not an exhaustive cross-browser, accessibility, legal or security certification. Technical privacy verification is complete. Redgrass granted written permission on 16 December 2026 for the tracker as presented, its card list, numbers and artist names, and the Redgrass logo, excluding online use of full original card images. Final visual checks were confirmed by the creator. See GitHub Releases for the publication status.
