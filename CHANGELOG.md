# Changelog

All notable changes to **R34G Player** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.1] - 2026-12-26

### Removed

- **Holiday icon switching:** removed seasonal holiday icon switching code, hooks, bundled assets, and the unused `chrono` dependency across all platforms (`postinst.sh` keeps cleanup of legacy holiday shadow `.desktop` files).

### Fixed

- **Linux Wayland window icon:** stopped stripping spaces in `set_gtk_program_name` so GTK `prgname` matches the packaged `R34G Player.desktop` entry on Wayland.
- **Packaged app icon:** updated `scripts/build-app.mjs` to use the existing `src-tauri/icons/icon.png` instead of missing `src-tauri/icons/source.png` so builds no longer fall back to the builder default icon.

## [0.1.0] - 2026-12-25

### Fixed

- **Linux holiday-shadow auto-removal & multi-distro categories:** added `src-tauri/linux/postinst.sh` (wired to deb/rpm `postInstallScript`), `--clear-holiday-icon`, and `$XDG_DATA_DIRS` system-entry refresh with symlink safety and atomic writes so stale user-shadow `.desktop` files are cleared automatically across Linux distros and flavors.
- **R34G holiday icons:** restored the cyan/white `Ri` Christmas and New Year holiday icons (`src-tauri/icons/holiday/{christmas,new-year}.png`) in place of the accidentally copied R34V assets.
- **Linux desktop menu categories:** updated the `.desktop` template, AppStream metainfo, and fallback desktop entry to declare `Categories=Network;AudioVideo;Video;` so R34G Player appears under both **Internet** and **Multimedia** instead of Lost & Found on FreeDesktop/KDE menus.

### Added

- Native Tauri v2 desktop and mobile client for `rule34gen.com` backed by a dedicated Rust SQLite worker thread (`taurifier-store.db`) and in-memory TTL API cache.
- System-derived device theme honoring OS dark/light mode and accent color across Windows, macOS, Android, iOS, and Linux desktops (XDG Portal, KDE, GNOME, XFCE, Cinnamon, MATE, and GTK settings).
- Consolidated 5-page dock (**Dashboard**, **Discover** with Discover/Catalog/Directory sub-tabs, **Library**, **Downloads**, **Settings**) with bottom-bar Back and dynamic portaled Pagination.
- Purpose-built video Dashboard: auto-cycling Popular spotlight hero, 5-card status bar, Continue Watching carousel, edge-aligned Favourites wall beside stacked Downloads and Up Next Queue panels, and a dynamic Latest rail.
- Enhanced HTML5 video player with quality switching, speed controls, frame stepping, A–B loop, theater/PiP/fullscreen, Watch Queue autoplay, and a unified `+ Add to` menu.
- Username/password account authentication at the top of Settings, non-toggleable signed-out thumbnail blur with click-to-login redirect, and tombstone-safe two-way favourites and filter sync.
- Full `rule34gen.com` KVS parser support including live content groups (`Straight`, `Gay`, `Futa`, `Music`), taxonomy autocomplete, and numeric tag listings.
- Stamped branding kit, documentation portal, and seasonal holiday icon sets (Halloween, Christmas, New Year) across all platforms.
