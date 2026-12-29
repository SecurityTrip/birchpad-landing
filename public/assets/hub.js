// Hub has its own release feed. No editor download or OS detection runs on this page.
const repository = "SecurityTrip/birch-hub";
const releases = `https://github.com/${repository}/releases`;
const packages = new Set([
  "windows-x64-setup.exe", "windows-x64.zip",
  "macos-arm64.dmg", "macos-x64.dmg", "linux-x64.zip",
]);

// Use the stable public release only. Never turn missing files, update-only packages,
// QA archives or URLs supplied by another repository into download actions.
export function parseRelease(release) {
  const tag = release?.tag_name;
  if (typeof tag !== "string" || !/^v(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){2}$/.test(tag)
      || release.draft !== false || release.prerelease !== false
      || !Number.isFinite(Date.parse(release.published_at))
      || release.html_url !== `${releases}/tag/${tag}` || !Array.isArray(release.assets)) return null;

  const version = tag.slice(1);
  const prefix = `birch-hub-${version}-`;
  const files = new Map();
  for (const asset of release.assets) {
    if (typeof asset?.name !== "string" || !asset.name.startsWith(prefix)) continue;
    const suffix = asset.name.slice(prefix.length);
    if (!packages.has(suffix) && suffix !== "SHA256SUMS.txt") continue;
    const url = `${releases}/download/${tag}/${asset.name}`;
    if (asset.browser_download_url !== url || asset.state !== "uploaded"
        || !Number.isSafeInteger(asset.size) || asset.size <= 0 || files.has(suffix)) return null;
    files.set(suffix, { url, bytes: asset.size });
  }
  if (![...packages].some((suffix) => files.has(suffix))) return null;
  return { version, files };
}

export async function loadRelease(request = fetch) {
  try {
    const response = await request(`https://api.github.com/repos/${repository}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json" }, credentials: "omit",
    });
    if (response.status === 404) return { state: "unreleased" };
    if (response.ok) {
      const release = parseRelease(await response.json());
      if (release) return { state: "published", ...release };
    }
  } catch { /* The public releases page is always available as a manual route. */ }
  return { state: "unavailable" };
}

export function showRelease(root, result) {
  // Keep the verified links in the HTML if the API cannot supply a stable release.
  if (result.state !== "published") return;
  const ru = root.documentElement.lang === "ru";
  const badge = root.querySelector("[data-hub-status]");
  const note = root.querySelector("[data-hub-note]");
  const sizes = new Intl.NumberFormat(ru ? "ru-RU" : "en", { maximumFractionDigits: 1 });
  badge.textContent = ru ? `Версия ${result.version}` : `Version ${result.version}`;
  note.textContent = ru
    ? `Выберите файл Birch Hub ${result.version} для своей системы.`
    : `Choose a Birch Hub ${result.version} package for your system.`;
  for (const group of root.querySelectorAll("[data-hub-files]")) {
    let hasPackage = false;
    for (const link of group.querySelectorAll("[data-hub-asset]")) {
      const asset = result.files.get(link.dataset.hubAsset);
      link.hidden = !asset;
      if (!asset) {
        link.removeAttribute("href");
        continue;
      }
      hasPackage = true;
      link.href = asset.url;
      const size = asset.bytes / 1048576;
      link.querySelector("small").textContent = (size < 0.1 ? "<" + sizes.format(0.1) : sizes.format(size)) + (ru ? " МиБ" : " MiB");
    }
    group.querySelector("[data-missing]").hidden = hasPackage;
  }
  const sums = result.files.get("SHA256SUMS.txt");
  const link = root.querySelector("[data-hub-sums]");
  link.hidden = !sums;
  if (sums) link.href = sums.url;
  else link.removeAttribute("href");
}

if (typeof document !== "undefined" && document.querySelector("[data-hub-status]")) {
  loadRelease().then((result) => showRelease(document, result));
}
