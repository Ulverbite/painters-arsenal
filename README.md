# Painters Arsenal — Collection Tracker

[**Open the collection tracker**](https://tools.ulverbiteminiatures.com/painters-arsenal/)

![Painters Arsenal collection tracker — Collect. Organise. Trade.](painters-arsenal/social-preview-v5.png)

A free, independent browser-based tool by [Ulverbite Miniatures](https://ulverbiteminiatures.com/) for collectors of Redgrass Creative's Painters Arsenal miniature painting tutorial cards.

Track your collection, organise spare copies, find missing cards and compare trade lists with fellow painters. No account is required.

## Features

- Catalogue of 60 confirmed distinct cards from 23 artists, with search, artist and ownership filters.
- Collection dashboard with owned and missing totals, spare copies and completion progress.
- Per-card ownership and quantity controls; changes are reflected throughout the tracker.
- Wanted & Spares workspace and copyable trade messages.
- Compare Trades workspace for matching another collector's wanted cards and spares using JSON files or pasted trade messages.
- Optional collector nickname for shared trade lists.
- Backup and Restore for downloadable collection files.
- Dark theme by default, with a matching light theme and saved appearance preference.
- Responsive layout, keyboard navigation and accessible control labels.

## Getting started

1. Open the [live tracker](https://tools.ulverbiteminiatures.com/painters-arsenal/).
2. In **Catalogue**, mark cards you own and adjust their quantities. Extra copies are counted as spares.
3. In **Wanted & Spares**, review missing cards and duplicates, or use **Copy list** to share your trade message.
4. In **Compare trades**, paste a complete trade message or import a trade JSON file from another collector. The tracker highlights cards they have that you need and cards you can offer them.
5. Use **Backup** to download a copy of your collection. Use **Restore** to recover a collection from a supported backup file.

Trade comparisons are informational; there is no marketplace, payment processing, messaging service or automatic exchange of cards.

## Storage, privacy and recovery

Collection quantities, the optional nickname and the selected theme are stored in the browser's local storage. There is no account database or automatic cloud synchronisation. Collection information and nicknames are included in shared or downloaded files only through the user's actions; the nickname is also included in copied trade messages when supplied.

- Use Backup regularly, especially before clearing site data, changing devices or changing browsers.
- Restore replaces collection quantities after confirmation when required. It does not import the other collector's inventory or restore appearance preferences or the locally saved nickname.
- Collection backups use the version 1 JSON format; trade lists use version 3 JSON. These are separate formats and serve different purposes.
- Unreadable saved collection data is protected against ordinary edits. The recovery controls allow downloading the original data or explicitly replacing it; the original is preserved locally before a confirmed replacement where storage permits.
- Collection changes are synchronised between tabs using the same browser storage. Browser locks are used where supported, with stale-write checks as a fallback; concurrent edits without locking support cannot be guaranteed to be race-free.

The site is hosted by GitHub Pages, which records visitor IP addresses for security. Fonts are self-hosted under their original SIL Open Font Licences. Cloudflare Web Analytics is optional and is loaded only after explicit consent. Users can decline or change their preference through Privacy settings without losing access to any tracker feature. See the [privacy notice](https://tools.ulverbiteminiatures.com/painters-arsenal/privacy.html) for details.

## Catalogue and credits

The initial checklist was assembled from collector records, with artist credits cross-referenced against the [official Painters Arsenal catalogue](https://www.redgrasscreative.com/painters-arsenal/) on 13 December 2026. Artist filters are views of one shared collection, not separate confirmed product releases. The checklist contains card titles, artist attributions and internal identifiers used for collection management; it does not reproduce tutorial instructions, original card artwork or official card layouts. The official reference is linked for attribution and verification. This records the source of the factual checklist. Redgrass separately confirmed permission for the tracker and its factual catalogue on 16 December 2026.

The catalogue distinguishes **Quick Purple Skin** by Angel Giraldez from **Purple Skin** by Durgin Paint Forge. **Quick Pale Skin** corresponds to the Angel Giraldez tutorial listed as Pale Skin in the official reference. Corrected titles retain stable card identifiers, and supported legacy collection aliases are merged without double-counting.

On 19 December 2026, we verified two additional cards with help from collectors. Neither appeared in the official online catalogue at the time: **Basic Fur** by Trained to Paint and **Blue Armor** by Lillegend Studio. The catalogue reflects the currently verified set (60 cards) and may need further updates as missing cards are identified or new cards become available. For corrections, include the card title, artist and a reliable reference.

## Project structure

| Path | Purpose |
| --- | --- |
| `painters-arsenal/index.html` | Self-contained application: HTML, CSS, JavaScript and catalogue data |
| `painters-arsenal/privacy.html` | Privacy information |
| `painters-arsenal/analytics.js` | Optional analytics consent controller |
| `painters-arsenal/fonts/` | Self-hosted variable fonts and original licences |
| `painters-arsenal/social-preview-v5.png` | Current promotional artwork for shared links |
| `painters-arsenal/redgrass-logo.webp` | Redgrass logo supplied for use with permission |
| `index.html` | Root redirect to the tracker |
| `CNAME` | Custom GitHub Pages hostname |
| `sitemap.xml` | Canonical page URLs |
| `robots.txt` | Crawler directives |
| `CHANGELOG.md` | Version history and validation record |
| `RELEASE_NOTES.md` | v1.0.0 release notes |
| `LICENSE` | Rights-reserved notice and permitted use |

The application uses native HTML, CSS and JavaScript. No build step, backend or package installation is required to deploy the current implementation.

## Feedback and collaboration

Created by Andrej, the miniature painter behind Ulverbite Miniatures.

For feedback, catalogue corrections or collaboration and licensing enquiries, visit [Ulverbite Miniatures](https://ulverbiteminiatures.com/) or [Instagram](https://www.instagram.com/ulverbiteminiatures/). Keep your collection backups private. Use the trade message or trade export feature when sharing your wanted cards and spares with other collectors.

## Rights and independence

The creator confirms that the promotional miniature imagery used for this project comes entirely from their own Ulverbite Miniatures painting and photography work. No official Redgrass tutorial-card imagery is used. Rights in any underlying third-party miniature designs remain with their respective holders; this statement is not a claim of ownership of those designs.

Painters Arsenal Collection Tracker is independently developed and operated by Ulverbite Miniatures. On 16 December 2026, Redgrass Creative granted written permission to publish the tracker as presented, use its card list, numbers and artist names, and use the Redgrass logo. Full original card images must not be used online. This permission does not establish a formal partnership, transfer ownership or grant downstream reuse rights. Original card imagery and other third-party materials remain subject to their respective rights.

The tracker is free to use at its official hosted URL. The public repository is **not an open-source project**. Rights in the original implementation, visual design and Ulverbite Miniatures artwork are reserved to the extent held by the creator. See [LICENSE](LICENSE) for details. Third-party components and materials retain their own applicable terms.

## Release status

Initial version: v1.0.0. See [CHANGELOG.md](CHANGELOG.md) for the version history, [RELEASE_NOTES.md](RELEASE_NOTES.md) for the initial release notes and [GitHub Releases](https://github.com/Ulverbite/painters-arsenal/releases) for published versions.

Application versions follow MAJOR.MINOR.PATCH: breaking changes, backwards-compatible features, and fixes respectively. Backup and trade format versions are maintained independently. Preserve stable card identifiers and backwards compatibility where possible.

© 2026 Ulverbite Miniatures.
