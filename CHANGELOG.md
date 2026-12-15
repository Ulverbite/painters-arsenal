# Changelog

Notable changes to Painters Arsenal Collection Tracker are documented here.

## [Unreleased] — planned v1.0.0

Initial public release preparation. This entry describes the current implementation; it is not an announcement of a published release.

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
- Creator attribution, independent-project disclaimer and privacy notice; prominent unofficial designation in the wordmark, browser title and sharing metadata.
- Documented checklist provenance and creator-confirmed origin of promotional miniature imagery.
- Custom domain, canonical URL, search metadata, Open Graph and Twitter/X metadata, and original 1200 × 630 social sharing image.
- Optional cookieless Cloudflare Web Analytics with explicit opt-in, equal consent choices, locally remembered preference and withdrawal through Privacy settings.
- Self-hosted Space Grotesk and Plus Jakarta Sans with original SIL Open Font Licences, and a dedicated privacy notice.
- Project README and rights-reserved notice.

### Corrected during pre-release testing

- Catalogue names for Quick Purple Skin and Quick Pale Skin, while retaining stable identifiers and avoiding duplicate counts.
- Dashboard and filtered catalogue counts.
- Alignment of Wanted & Spares panels.
- Inconsistent icon weights and glyph alignment.
- Horizontal layout shifts when switching between workspaces of different page heights.
- Stale-tab writes, accidental overwriting of unreadable stored data, keyboard focus loss and copying from a hidden workspace.

### Validation recorded

- 41 initial automated logic checks and 18 targeted regression checks passed during development, using isolated test data and simulated browser storage.
- Selected light and dark colour pairs were checked for contrast.
- User-confirmed browser checks, including resolution of the Brave desktop layout shift.
- Social previews confirmed in Facebook, LinkedIn and Discord.
- Cloudflare page-view reporting confirmed.

These checks are not an exhaustive cross-browser, accessibility, legal or security certification. The release tag, final privacy and brand-rights review, and search indexing setup remain separate release milestones.
