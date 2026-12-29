import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { loadRelease, parseRelease, showRelease } from "../public/assets/hub.js";

const releases = "https://github.com/SecurityTrip/birch-hub/releases";
const suffixes = [
  "windows-x64-setup.exe", "windows-x64.zip", "macos-arm64.dmg", "macos-x64.dmg", "linux-x64.zip",
];

function asset(suffix, version = "0.1.0") {
  const name = `birch-hub-${version}-${suffix}`;
  const url = `${releases}/download/v${version}/${name}`;
  return { name, browser_download_url: url, size: 1572864, state: "uploaded" };
}

function publication(assets = [asset(suffixes[0])]) {
  return {
    tag_name: "v0.1.0", published_at: "2026-12-01T00:00:00Z", draft: false, prerelease: false,
    html_url: releases + "/tag/v0.1.0", assets,
  };
}

test("Hub uses a separate public endpoint and lists only matching public installer assets", async () => {
  const files = [...suffixes, "SHA256SUMS.txt", "macos-arm64.zip", "windows-x64-full.nupkg", "windows-arm64-setup.exe"];
  const release = publication(files.map((suffix) => asset(suffix)));
  release.assets.push(asset(suffixes[0], "0.1.1"), { name: "birchpad-0.1.0-windows-x64-setup.exe" });
  const result = await loadRelease(async (url, options) => {
    assert.equal(url, "https://api.github.com/repos/SecurityTrip/birch-hub/releases/latest");
    assert.equal(options.credentials, "omit");
    return { ok: true, json: async () => release };
  });
  assert.equal(result.state, "published");
  assert.equal(result.version, "0.1.0");
  assert.deepEqual([...result.files.keys()], [...suffixes, "SHA256SUMS.txt"]);
});

test("Hub refuses draft, preview, invalid, mismatched and incomplete releases", () => {
  for (const changed of [
    { draft: true }, { prerelease: true }, { published_at: null }, { published_at: "invalid" },
    { tag_name: "v0.1.0-rc.1" }, { tag_name: "v0.1.0-nightly.1" }, { tag_name: "v0.1" },
    { html_url: "https://github.com/SecurityTrip/Birchpad/releases/tag/v0.1.0" },
    { assets: [] }, { assets: [asset("SHA256SUMS.txt")] }, { assets: [asset("macos-x64.zip")] },
    { assets: [asset(suffixes[0]), asset(suffixes[0])] },
  ]) assert.equal(parseRelease({ ...publication(), ...changed }), null);
  for (const bad of [
    { size: 0 }, { size: -1 }, { size: 1.5 }, { state: "starter" },
    { browser_download_url: "https://example.com/birch-hub-0.1.0-windows-x64-setup.exe" },
    { browser_download_url: asset(suffixes[0], "0.1.1").browser_download_url },
    { browser_download_url: asset(suffixes[1]).browser_download_url },
  ]) assert.equal(parseRelease(publication([{ ...asset(suffixes[0]), ...bad }])), null);
});

test("The API cannot replace the published fallback with unavailable or invalid data", async () => {
  assert.equal((await loadRelease(async () => ({ status: 404 }))).state, "unreleased");
  for (const request of [
    async () => { throw new Error("offline"); },
    async () => ({ status: 403, ok: false }),
    async () => ({ ok: true, json: async () => { throw new Error("invalid JSON"); } }),
    async () => ({ ok: true, json: async () => publication([]) }),
  ]) assert.equal((await loadRelease(request)).state, "unavailable");
});

test("Only the available package is shown, with localized size and no stale links", () => {
  for (const lang of ["ru", "en"]) {
    const one = "macos-arm64.dmg";
    const link = () => ({ href: "fallback", hidden: false, removeAttribute(name) { delete this[name]; } });
    const files = suffixes.map((hubAsset) => {
      const size = {};
      return { ...link(), dataset: { hubAsset }, size, querySelector: () => size };
    });
    const groups = [files.slice(0, 2), files.slice(2, 4), files.slice(4)].map((links) => {
      const missing = { hidden: true };
      return { missing, querySelector: () => missing, querySelectorAll: () => links };
    });
    const elements = {
      "[data-hub-status]": {}, "[data-hub-note]": {}, "[data-hub-sums]": link(),
    };
    const root = {
      documentElement: { lang },
      querySelector: (key) => elements[key],
      querySelectorAll: (key) => key === "[data-hub-files]" ? groups : [],
    };
    for (const state of ["unavailable", "unreleased"]) {
      showRelease(root, { state });
      assert.ok(files.every((file) => !file.hidden && file.href === "fallback"));
      assert.equal(elements["[data-hub-sums]"].href, "fallback");
    }
    showRelease(root, { state: "published", ...parseRelease(publication([asset(one)])) });
    assert.deepEqual(files.filter((file) => !file.hidden).map((file) => file.href),
      [asset(one).browser_download_url]);
    assert.deepEqual(groups.map((group) => group.missing.hidden), [false, true, false]);
    assert.equal(files[2].size.textContent, lang === "ru" ? "1,5 МиБ" : "1.5 MiB");
    assert.ok(files.filter((file) => file.hidden).every((file) => !file.href));
    assert.ok(elements["[data-hub-sums]"].hidden);
    assert.equal(elements["[data-hub-sums]"].href, undefined);
  }
});

test("Both static pages offer the five Hub packages and checksums without JavaScript", () => {
  for (const lang of ["ru", "en"]) {
    const path = lang === "ru" ? "/" : "/en/";
    const other = lang === "ru" ? "/en/" : "/";
    const read = (file) => readFileSync(new URL("../public" + path + file, import.meta.url), "utf8");
    const page = read("hub/index.html");
    assert.ok(page.includes(`href="${other}hub/"`));
    assert.ok(page.includes(`href="${path}#download"`));
    assert.ok(page.includes(`href="${releases}"`));
    assert.ok(page.includes('src="/assets/hub.js"'));
    assert.doesNotMatch(page, /site\.js|data-asset=|\.nupkg|data-hub-files hidden|In development|В разработке/);
    const links = [...page.matchAll(/data-hub-asset="([^"]+)" href="([^"]+)"/g)];
    assert.deepEqual(links.map((match) => match[1]), suffixes);
    for (const [, suffix, url] of links) assert.equal(url, asset(suffix).browser_download_url);
    assert.ok(page.includes('data-hub-sums href="' + asset("SHA256SUMS.txt").browser_download_url + '"'));
    const editor = read("index.html");
    assert.ok(editor.includes(`href="${path}hub/"`));
    assert.match(editor, /href="https:\/\/github\.com\/SecurityTrip\/Birchpad\/releases\/download\//);
    assert.ok(!editor.includes('src="/assets/hub.js"'));
  }
});
