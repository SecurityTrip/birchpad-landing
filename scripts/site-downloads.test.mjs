import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { setImmediate } from "node:timers/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";

const script = readFileSync(new URL("../public/assets/site.js", import.meta.url), "utf8");
const fallback = "/old-macos.zip";

async function landing(version, names, flags = {}, releaseFeature = "0.9.3") {
  const feature = { dataset: { releaseFeature }, hidden: true };
  const size = {};
  const card = { dataset: { asset: "macos.dmg" }, href: fallback, querySelector: () => size };
  const primary = { dataset: {}, querySelector: () => ({}) };
  runInNewContext(script, {
    addEventListener() {},
    navigator: { platform: "MacIntel", userAgent: "" },
    document: {
      documentElement: { lang: "en" },
      querySelector(selector) {
        if (selector === "[data-primary]") return primary;
        if (selector === '.dl-list [data-asset="macos.dmg"]') return card;
        return null;
      },
      querySelectorAll(selector) {
        if (selector === "[data-release-feature]") return [feature];
        return selector === "[data-asset]" ? [primary, card] : [];
      },
    },
    async fetch() {
      return { ok: true, json: async () => ({
        tag_name: "v" + version,
        ...flags,
        assets: names.map(name => ({ name, browser_download_url: "/" + name, size: 1048576 })),
      }) };
    },
  });
  await setImmediate();
  return { links: [primary.href, card.href, size.textContent], featureHidden: feature.hidden };
}

async function macLinks(version, names) {
  return (await landing(version, names)).links;
}

test("notification center highlight waits for a published stable release", async () => {
  for (const [version, flags] of [
    ["0.9.2", {}], ["0.9.3", { draft: true }], ["0.9.3-rc.1", { prerelease: true }],
  ]) assert.equal((await landing(version, [], flags)).featureHidden, true);
  for (const version of ["0.9.3", "0.10.0", "1.0.0"]) {
    assert.equal((await landing(version, [])).featureHidden, false);
  }
});

test("file tools highlight waits for a published 0.9.4 release", async () => {
  for (const [version, flags] of [
    ["0.9.3", {}], ["0.9.4", { draft: true }], ["0.9.4-nightly.1", { prerelease: true }],
  ]) assert.equal((await landing(version, [], flags, "0.9.4")).featureHidden, true);
  assert.equal((await landing("0.9.4", [], {}, "0.9.4")).featureHidden, false);
});

test("Workbench and the new download wait for published stable 0.9.5", async () => {
  for (const [version, flags] of [
    ["0.9.5", { draft: true }], ["0.9.5-rc.1", { prerelease: true }], ["0.9.5-nightly.1", {}],
  ]) {
    const { links, featureHidden } = await landing(version, [`birchpad-${version}-macos.dmg`], flags, "0.9.5");
    assert.equal(featureHidden, true);
    assert.deepEqual(links, [fallback, fallback, undefined]);
  }
  assert.equal((await landing("0.9.4", [], {}, "0.9.5")).featureHidden, true);
  const dmg = "birchpad-0.9.5-macos.dmg";
  const { links, featureHidden } = await landing("0.9.5", [dmg], {}, "0.9.5");
  assert.equal(featureHidden, false);
  assert.deepEqual(links, ["/" + dmg, "/" + dmg, "1.0 MB"]);
});

test("macOS links prefer the current disk image to a ZIP", async () => {
  const dmg = "birchpad-0.8.2-macos.dmg";
  assert.deepEqual(await macLinks("0.8.2", ["birchpad-0.8.2-macos.zip", dmg]),
    ["/" + dmg, "/" + dmg, "1.0 MB"]);
});

test("macOS links still work for the previous ZIP release", async () => {
  const zip = "birchpad-0.8.1-macos.zip";
  assert.deepEqual(await macLinks("0.8.1", ["birchpad-0.8.2-macos.dmg", zip]),
    ["/" + zip, "/" + zip, "1.0 MB"]);
});

test("a release without a matching macOS download keeps the fallback", async () => {
  assert.deepEqual(await macLinks("0.8.2", ["birchpad-0.8.2-macos.pkg"]),
    [fallback, fallback, undefined]);
});

test("0.9.6 highlights and download links wait for a published stable release", async () => {
  const dmg = "birchpad-0.9.6-macos.dmg";
  for (const [version, flags] of [
    ["0.9.5", {}], ["0.9.6", { draft: true }], ["0.9.6-nightly.1", {}],
    ["0.9.6-rc.1", { prerelease: true }],
  ]) {
    const { featureHidden } = await landing(version, [], flags, "0.9.6");
    assert.equal(featureHidden, true);
  }
  const { links, featureHidden } = await landing("0.9.6", [dmg], {}, "0.9.6");
  assert.equal(featureHidden, false);
  assert.deepEqual(links, ["/" + dmg, "/" + dmg, "1.0 MB"]);
});

test("0.9.7 highlights and download links wait for a published stable release", async () => {
  const dmg = "birchpad-0.9.7-macos.dmg";
  for (const [version, flags] of [
    ["0.9.6", {}], ["0.9.7", { draft: true }], ["0.9.7-nightly.1", {}],
    ["0.9.7-rc.1", { prerelease: true }],
  ]) {
    const { featureHidden } = await landing(version, [], flags, "0.9.7");
    assert.equal(featureHidden, true);
  }
  const { links, featureHidden } = await landing("0.9.7", [dmg], {}, "0.9.7");
  assert.equal(featureHidden, false);
  assert.deepEqual(links, ["/" + dmg, "/" + dmg, "1.0 MB"]);
});
