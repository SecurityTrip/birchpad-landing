---
title: Side panels
description: Document List, Function List, Document Map, Folder as Workspace, Project Panels, Clipboard History and the Character Panel.
---

Panels dock to the left, right or bottom of the documents. Several panels on one side become tabs. Open panels come back on the next start. Starting with 0.9.2, Birchpad also remembers side dock widths and expanded folders.

| Panel | Where | What it does |
|---|---|---|
| Document List | **View** | The open documents with their paths. Click to show one, middle-click to close it, click a heading to sort. |
| Function List | **View** | The document's classes, functions, methods and sections as a tree, for 28 languages including Markdown headings. Follows edits, highlights the definition the caret is in, filters and sorts. |
| Document Map | **View** | The minimap sits at the right edge of the focused text editor without replacing the Function List. Drag its frame to scroll, hover over the map to preview lines, and select a marker to jump to it. Set the width in **Preferences → Appearance** (since 0.9.2). |
| Folder as Workspace | **File → Open Folder as Workspace…** | Folders as trees, kept current as files come and go. Double-click opens a file. Its menu copies paths, runs Find in Files in a folder, opens the file manager or a terminal. |
| Project 1–3 | **View → Project** | Projects of folders and files in Notepad++'s `.workspace` files, so a project opens in both editors. Saved as soon as they change. |
| Clipboard History | **Edit** | Texts copied in Birchpad and other programs, newest first. Double-click to paste. |
| Character Panel | **Edit** | The 256 values of the document's code page with their characters and HTML entities. Double-click to insert. |
| Search results | <kbd>F7</kbd> | See [Find and replace](/en/docs/search/#search-results-panel). |

A folder dropped on the window or given on the [command line](/en/docs/command-line/) opens as a workspace too.

## Workbench

Starting with 0.9.5, the narrow rail on the left opens the terminal, search, documents and other tools even with no folder open. Click a visible tool again to hide it. The gear opens **Settings → Preferences… → Appearance**; use **Workbench tool rail** to pin and reorder your tools. Turn off **Workbench layout** to return to the classic layout without changing your theme.

### Terminal

**View → Terminal** opens the system shell (or your configured shell). In **Settings → Preferences… → Terminal**, choose the terminal's font family and size independently: an empty family and size 0 inherit the editor typography, an explicit size of 4–72 pixels ignores editor zoom. This resizes the running shell without restarting it.

### Git in a workspace

Open a Git worktree with **File → Open Folder as Workspace…**. The tree marks new, modified, staged and conflicted files; collapsed folders also show changes underneath them. **Commits** on the rail shows working-tree changes, staged changes and recent commits. Stage or unstage individual files there. Commits are local: Birchpad neither stages other changes nor pushes.

In a tracked file's menu, **Roll Back File** asks before restoring the file to the version in the Git index. It keeps staged changes and refuses to discard edits in an unsaved buffer. In the editor's context menu, **Roll Back Changed Lines** restores only the selected change against the index. This is a regular undoable edit and does not save the file.
