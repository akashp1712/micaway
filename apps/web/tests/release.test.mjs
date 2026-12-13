import assert from "node:assert/strict";
import test from "node:test";
import { getLatestRelease, parseRelease } from "../public/release.mjs";

const base = "https://github.com/akashp1712/micaway/releases/download/v0.5.4";
function zip(arch = "universal", count = 3) {
  const name = `MicAway-0.5.4-${arch}.zip`;
  return {
    name,
    download_count: count,
    state: "uploaded",
    browser_download_url: `${base}/${name}`,
  };
}

function release(...assets) {
  return {
    tag_name: "v0.5.4",
    draft: false,
    prerelease: false,
    published_at: "2026-11-07T18:15:05Z",
    assets,
  };
}

test("counts matching ZIPs once and selects universal regardless of ordering", () => {
  const assets = [
    zip("arm64", 2),
    zip("x86_64", 1),
    zip(),
    zip("source"),
    { name: "MicAway-0.5.4-universal.sha256" },
    { name: "MicAway-0.5.3-universal.zip" },
  ];
  for (const order of [assets, assets.toReversed()]) {
    assert.deepEqual(parseRelease(release(...order)), {
      downloads: 6,
      tag: "v0.5.4",
      zipUrl: zip().browser_download_url,
    });
  }
  assert.deepEqual(parseRelease(release(zip("arm64", 0))), {
    downloads: 0,
    tag: "v0.5.4",
    zipUrl: null,
  });
});

test("rejects drafts, prereleases, unpublished or malformed releases and missing packages", () => {
  const stable = release(zip());
  for (const invalid of [
    null,
    {},
    [],
    release(),
    release(null),
    release({ name: 4 }),
    release({ name: "x".repeat(256) }),
    release(zip("source")),
    release(zip(), zip()),
    release({ ...zip(), state: "starter" }),
    { ...stable, draft: true },
    { ...stable, draft: undefined },
    { ...stable, prerelease: true },
    { ...stable, prerelease: 0 },
    { ...stable, published_at: null },
    { ...stable, tag_name: "../main" },
    { ...stable, tag_name: "v0.5.3" },
    { ...stable, assets: {} },
    { ...stable, assets: new Array(101).fill(zip()) },
  ]) {
    assert.equal(parseRelease(invalid), null);
  }
});

test("rejects partial totals, unsafe counts and sum overflow", () => {
  for (const count of [
    "5",
    null,
    -1,
    Number.NaN,
    Number.POSITIVE_INFINITY,
    1.5,
    Number.MAX_SAFE_INTEGER,
    2 ** 53,
  ]) {
    assert.equal(parseRelease(release(zip(), zip("arm64", count))), null);
  }
});

test("accepts only the exact repository, tag and filename", () => {
  const url = zip().browser_download_url;
  for (const bad of [
    null,
    url.replace("https:", "http:"),
    url.replace("github.com", "github.com.example.org"),
    url.replace("github.com", "github.com@evil.example"),
    url.replace("micaway", "other"),
    url.replace("v0.5.4", "v0.5.3"),
    url.replace("universal", "arm64"),
    `${url}?redirect=evil`,
    url.replace("/download/", "/download/%2e%2e/"),
    "x".repeat(3000),
  ]) {
    assert.equal(
      parseRelease(release({ ...zip(), browser_download_url: bad })),
      null
    );
  }
});

test("uses only /latest even if there are more than 100 releases", async ({
  mock,
}) => {
  const stable = release(zip());
  const fetchMock = mock.method(globalThis, "fetch", (url) =>
    Response.json(
      url.endsWith("/latest") ? stable : new Array(101).fill(stable)
    )
  );
  assert.deepEqual(await getLatestRelease(), parseRelease(stable));
  assert.equal(fetchMock.mock.callCount(), 1);
  const [url, options] = fetchMock.mock.calls[0].arguments;
  assert.equal(
    url,
    "https://api.github.com/repos/akashp1712/micaway/releases/latest"
  );
  assert.equal(options.redirect, "error");
  assert.equal(options.headers.Authorization, undefined);
});

test("fails closed on HTTP, network, invalid JSON and oversized bodies", async ({
  mock,
}) => {
  const responses = [
    ...[403, 404, 429, 503].map((status) => new Response(null, { status })),
    new Response("{"),
    Response.json(null),
    Response.json([release(zip())]),
    Response.json(release(zip()), { headers: { "Content-Length": "300000" } }),
    Response.json({ ...release(zip()), body: "x".repeat(300_000) }),
  ];
  const fetchMock = mock.method(globalThis, "fetch", () => {
    if (!responses.length) {
      throw new Error("offline");
    }
    return responses.shift();
  });
  const attempts = responses.length + 1;
  for (let i = 0; i < attempts; i++) {
    assert.equal(await getLatestRelease(), null);
  }
  assert.equal(fetchMock.mock.callCount(), attempts);
});

test("aborts a stalled response body without retrying", {
  timeout: 5000,
}, async ({ mock }) => {
  let aborted = false;
  const request = mock.method(
    globalThis,
    "fetch",
    (_, { signal }) =>
      new Response(
        new ReadableStream({
          start(controller) {
            signal.addEventListener("abort", () => {
              aborted = true;
              controller.error(signal.reason);
            });
          },
        })
      )
  );
  assert.equal(await getLatestRelease(), null);
  assert.equal(aborted, true);
  assert.equal(request.mock.callCount(), 1);
});
