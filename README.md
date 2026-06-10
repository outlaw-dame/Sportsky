# Sportsky

Sportsky is a **local-first sports social client first** and an **open dual-protocol sports platform later**.

The first product is a PWA client over existing open-social APIs:

- Bluesky API for microblog-style sports posts, replies, reposts, quotes, and feeds.
- Mastodon API for Fediverse microblogging, statuses, boosts, favorites, content warnings, hashtags, and timelines.
- Lemmy and PieFed APIs where Threadiverse/forum-style communities are needed.
- Mbin conventions for hybrid microblog + threaded/forum design, without blindly copying every feature.
- Nostr is deferred until the core sports UX is stable.

The later platform phase will add ActivityPub + ATProto native support using sidecar-first protocol runtimes and strict canonical identity rules.

## Current phase

**Phase 0 / repo foundation**

This scaffold intentionally focuses on documentation, ADR discipline, Framework7-first PWA shell, Konsta as an approved companion layer, Iconoir as the default custom icon set, local-first privacy contracts, provider adapter contracts, canonical sports/content models, search abstractions, tests, and CI.

It does **not** implement full ActivityPub, full ATProto, or Nostr server infrastructure.

## Frontend doctrine

Framework7 owns app shell, routing, page stack, tabs, navbars, sheets, dialogs, panels, native-feeling transitions, and app-level mobile/PWA behavior.

Konsta UI is approved only as a companion component layer inside Framework7-owned pages for custom Sportsky modules such as GameHub cards, prediction cards, source/reputation cards, and dense sports widgets.

Iconoir is the default custom icon set. Native OS emoji are used by default.

## Quick start

```bash
pnpm install
pnpm validate
pnpm dev
```

## Documentation

Start here:

- [`docs/README.md`](docs/README.md)
- [`docs/architecture/canonical-reference.md`](docs/architecture/canonical-reference.md)
- [`docs/architecture/frontend-architecture-and-native-pwa-experience.md`](docs/architecture/frontend-architecture-and-native-pwa-experience.md)
- [`docs/adr/README.md`](docs/adr/README.md)
