---
title: Roadmap
description: Birchpad's phases, from the first notepad to plugins, full parity with Notepad++ and beyond.
---

Birchpad first catches up with Notepad++ (phases 1–6), then goes further (phase 7). Phases are ordered by dependency, not by calendar. The detailed list with checkmarks is [ROADMAP.md](https://github.com/SecurityTrip/Birchpad/blob/main/docs/ROADMAP.md).

## ✓ 1. MVP notepad

Tabs, lossless encodings and line endings, simple find and replace, a Notepad++-like status bar, a single instance with Notepad++'s command line, installers, portable mode.

## ✓ 2. Notepad++-level editor

Highlighting for 50 languages with tree-sitter, embedded languages, folding, multi-cursor and columns, smart highlighting, bookmarks, line operations, split view, sessions with backups, watching files, automatic updates.

## ✓ 3. Search and navigation — 0.1.3

Extended mode and regular expressions, marks, Find in Files, the search results panel, incremental search, side panels (Function List, Document Map, workspace, projects), navigation history, change history.

## ✓ 4. Customization — 0.1.4

Themes and Notepad++ theme import, the Style Configurator, Preferences, the Shortcut Mapper, macros, User Defined Languages, auto-completion, the Run and Tools menus, DOS and EBCDIC code pages, a Russian interface, printing, right-to-left text.

## ✓ 5. Plugins — 0.1.5

Plugins as sandboxed WebAssembly components (commands, document events, the plugin panel), scripts in Rhai, Plugins Admin with an allowlist for organizations and the `UserScripts` policy. Built-in versions of popular Notepad++ plugins: JSON Viewer, XML Tools, Hex Editor, Compare, Spell Checker. The whole interface translated into Russian.

## ✓ 6. Full parity with Notepad++ — 0.2.0 → 0.6.0

Everything Phases 1–5 did differently or left for later. The phase ships in several releases:

- **✓ 0.2.0**: pinned and colored tabs, the tab’s menu and Close Multiple Documents, the document switcher, the Window menu, the toolbar, the text’s context menu, window modes, a dark interface, fonts in themes, more Preferences, “Edit with Birchpad” in the Explorer, Birchpad as the default editor.
- **✓ 0.3.0**: updating from the window that announces it; tests four times faster and much wider.
- **✓ 0.4.0**: Markdown and PlantUML preview, the UDL editor, API files of its own for 15 languages, closing HTML and XML tags, right-to-left text, a German interface, EBCDIC 875 and NEL.
- **✓ 0.5.0**: print preview, file hashes in a window, Notepad++'s Help menu, all of Notepad++'s command line options, installing PlantUML with one button.
- **✓ 0.6.0**: plugin API 0.2 (settings, files with permission, panels of their own, background work), script commands, ComparePlus-style Compare, JSON Viewer's tree, XPath and schema validation in XML Tools, Hex Editor in place, an English dictionary included, the online plugin catalog, documentation in Russian, a last comparison with Notepad++.

## ✓ 7. Beyond Notepad++ — 0.7.0 → 1.0.0

- **✓ 0.7.0**: a command palette, Go to File, syntax-aware selection, sticky scroll, and the few menus, Preferences and command line options of Notepad++ 8 that the last comparison found missing.
- **✓ 0.7.1–0.7.6**: minimizing to the system tray, a custom dark tone; zoom, a white background and export for PlantUML diagrams; fixes and security updates.
- **✓ 0.7.7**: PlantUML on real repositories: highlighting and folding of its own, `!include` through variables and functions, mistakes on their own lines, Graphviz and ELK, PlantUML kept running.
- **✓ 0.8.0**: an LSP client, Git (changes in the gutter, blame, diff), an integrated terminal.
- **✓ 0.8.1**: a floating Find window, file operations in the workspace tree and a French interface.
- **✓ 0.8.2**: a Spanish interface, macOS DMG and PKG packages and preparation of WinGet submissions for the MSI.
- **✓ 0.8.3**: fixes to XML validation and automatic updates on macOS.
- **✓ 0.9.0**: read-only viewing and search for multi-gigabyte UTF-8 files, CSV and JSON viewers, editing existing files over SFTP through OpenSSH, and opt-in Vim mode.
- **✓ 0.9.1**: separate font and size preferences for Markdown and PlantUML preview.
- **✓ 0.9.2**: restores window size, maximized state, dock widths and expanded folders, and adds an inline Document Map with hover previews and markers for search, bookmarks and diagnostics.
- **✓ 0.9.3**: a project notification center with unread history and a signed feed, independent of updates.
- **✓ 0.9.4**: two- or three-pane file comparison, JSON/YAML conversion, CSV column shading and a viewer for multi-gigabyte CSV exports.
- **✓ 0.9.5**: Workbench, a customizable tool rail, Git status and local commits in the workspace, and one Compare menu.
- **✓ 0.9.6**: streaming search results and history controls, on-demand large log tabs, improved spell checking and terminal typography, and save/recovery safeguards.
- **✓ 0.9.7**: Korean interface and notification translations, Finder and Windows tray file opening fixes, PlantUML preview and Linux D-Bus security fixes.
- **✓ 1.0.0** — stable release. Open [Birch Hub](/en/hub/) from Help, optionally install it on Windows x64 and manage installation statistics separately in each app.

## Releases

| Channel | Built from | Cadence |
|---|---|---|
| Nightly | the next version's branch | nightly, when there are changes |
| Beta | `release/x.y` | every 1–2 weeks |
| Stable | tags on the release branch | every 4–8 weeks |

In the works: Authenticode signing for Windows and notarization for macOS, an ARM64 MSI, a Scoop manifest, ADMX/ADML templates.
