// @ts-check
// Shared by the static homepage and the two server routes. No server config here.
export const releasesPage =
  "https://github.com/akashp1712/micaway/releases/latest";
const latest =
  "https://api.github.com/repos/akashp1712/micaway/releases/latest";
const versionTag = /^v(\d+\.\d+\.\d+)$/;
const maxBytes = 256 * 1024;

/**
 * @param {unknown} value
 * @returns {value is Record<string, unknown>}
 */
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Count only uploaded MicAway app ZIPs for the single latest stable tag.
 * GitHub counts downloads, including repeats, not people or installations.
 * @param {unknown} release
 */
export function parseRelease(release) {
  if (
    !isRecord(release) ||
    release.draft !== false ||
    release.prerelease !== false ||
    typeof release.published_at !== "string" ||
    !Number.isFinite(Date.parse(release.published_at))
  ) {
    return null;
  }
  const { tag_name: tag, assets } = release;
  if (
    typeof tag !== "string" ||
    tag.length > 64 ||
    !Array.isArray(assets) ||
    assets.length > 100
  ) {
    return null;
  }
  const version = versionTag.exec(tag)?.[1];
  if (!version) {
    return null;
  }

  const prefix = `MicAway-${version}-`;
  const universal = `${prefix}universal.zip`;
  const names = [universal, `${prefix}arm64.zip`, `${prefix}x86_64.zip`];
  const seen = new Set();
  let downloads = 0;
  let zipUrl = null;
  for (const asset of assets) {
    if (
      !asset ||
      typeof asset.name !== "string" ||
      !asset.name ||
      asset.name.length > 255
    ) {
      return null;
    }
    if (!names.includes(asset.name)) {
      continue;
    }
    const count = asset.download_count;
    const url = `https://github.com/akashp1712/micaway/releases/download/${tag}/${asset.name}`;
    if (
      seen.has(asset.name) ||
      asset.state !== "uploaded" ||
      asset.browser_download_url !== url ||
      !Number.isSafeInteger(count) ||
      count < 0 ||
      !Number.isSafeInteger(downloads + count)
    ) {
      return null;
    }
    downloads += count;
    seen.add(asset.name);
    if (asset.name === universal) {
      zipUrl = url;
    }
  }
  return seen.size === 0 ? null : { downloads, tag, zipUrl };
}

/** @param {Response} response */
async function readRelease(response) {
  if (
    !(response.ok && response.body) ||
    Number(response.headers.get("content-length")) > maxBytes
  ) {
    return null;
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let text = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      return parseRelease(JSON.parse(text + decoder.decode()));
    }
    bytes += value.byteLength;
    if (bytes > maxBytes) {
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}

/** @param {Record<string, string>} [headers] */
export async function getLatestRelease(headers = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);
  try {
    const response = await fetch(latest, {
      cache: "no-store",
      credentials: "omit",
      headers: { Accept: "application/vnd.github+json", ...headers },
      redirect: "error",
      signal: controller.signal,
    });
    return await readRelease(response);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
    controller.abort();
  }
}
