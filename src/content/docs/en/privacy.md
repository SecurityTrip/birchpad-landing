---
title: Privacy
description: Birchpad collects no personal data. Which network requests it makes and how to turn them off.
---

Documents, sessions and backups stay on your computer. Birchpad has no accounts or crash reporting. Update checks send install statistics by default. You can turn them off in Preferences.

## Network requests

- **Updates.** Birchpad requests the signed manifest from `https://api.birchpad.ru/v1/updates/check` and falls back to GitHub if that fails. Setting `updates.url` directs checks to that mirror without sending install statistics. With automatic updates enabled, copies installed through the Windows EXE or macOS PKG download the new version from the URL in the manifest.
- **PlantUML, plugins and dictionaries.** Downloads start when you request them. Set `network.online-features = false` to disable them. See [Preview](/en/docs/preview/) and [Plugins and scripts](/en/docs/plugins/).

Language servers are programs you configure. Birchpad starts them on your computer and sends them the text of documents in the corresponding language. Git integration uses your installed `git` to read the local repository.

GitHub receives the network address and time of requests for files it serves. These requests are covered by [GitHub's privacy statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement).

### Notifications in 0.9.3 and later

When enabled, Birchpad checks the public signed feed about every 15 minutes while open
and on request from the notification center. It sends a generic Birchpad User-Agent
and a cache validator when available, not an installation ID, version, OS, locale,
or read receipt. Like other HTTP requests it exposes your network address. History
and read status stay on your device. Turn receiving off in **Preferences → Updates →
Receive Birchpad notifications** or disable online features.

Notification statistics are sent separately by default: delivery, display in
the center, and clicks on notice links. These requests contain only the notice ID,
event type, and a random per-event ID for retries. No installation ID or notice text
is sent. Turn this off in **Preferences → Updates → Send notification statistics**.
Unsent entries are discarded. Debug notices never send statistics.

## Install statistics

The request includes a random install ID, Birchpad version, update channel, platform, how PlantUML was installed and the version of the Birchpad component if present. Birchpad creates the ID on the first check with statistics enabled and stores it in `state.toml`. The ID is independent of the computer and user.

The service keeps one record per ID with the first and current versions, channel, platform, PlantUML details and the times of the first and most recent checks. It keeps no IP addresses, User-Agent headers or history of checks.

## Turning it off

- `updates.statistics = false` turns off statistics and deletes the ID from `state.toml`. Update checks send an empty body, `{}`.
- `updates.mode = "off"` turns off update checks and downloads. Set `network.online-features = false` as well to disable downloads of PlantUML, plugins and dictionaries from the catalog.
- `updates.mode = "notify"` announces new versions and leaves downloads to you.
- Administrators can set the `UpdateStatistics`, `UpdateMode` and `OnlineFeatures` policies. See [For administrators](/en/docs/admin/).

Links you choose to open go to your browser.

## Birch Hub installation statistics

[Birch Hub](/en/hub/) checks the catalog and its own updates independently of the editor. If the update server is unavailable, Hub may request the same signed documents from GitHub. These requests contain no installation ID.

Installation statistics are on by default. While running, Hub sends its own random installation ID, Hub version and platform to `api.birchpad.ru` at most once per UTC day. Hub uses a separate ID from the editor. It never sends the list of installed apps, file names or document contents. For each ID, the service keeps the latest version and platform and the times of the first and most recent reports.

Expand the Birch Hub card and turn off statistics to stop sending reports. This deletes the local ID. Past reports still count on the server. Turning statistics back on creates a new ID. The editor has its own setting.

## From Birchpad to Hub

With installation statistics enabled, the editor can report the offer, the decision, dismissal and installation steps. It sends a random per-offer ID, event name, source (automatic or Help), editor version and platform. Error reports omit the error text. These events contain no permanent installation IDs.

When installation statistics are enabled, Birchpad can create a temporary receipt for Hub Setup on Windows x64 in `%LOCALAPPDATA%\Birch\HubOffer\v1.json`. For seven days Hub can use the same offer ID to report opening the panel and launching the editor if Hub statistics are on. Starting in the tray does not count as opening the panel.

The service counts each action once per offer. After seven days it aggregates the results by day of offer, version, platform and source. It keeps a hash of the offer ID for one extra day to detect duplicates. Turn off installation statistics in both the editor and Hub to stop reporting. The two settings are independent.

## This website

birchpad.ru is a static site on GitHub Pages with no analytics and no cookies. The download buttons ask GitHub's API for the latest version number.

The original policy is [PRIVACY.md](https://github.com/SecurityTrip/Birchpad/blob/main/PRIVACY.md) in the project's repository.
