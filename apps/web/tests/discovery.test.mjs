import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (name) =>
  readFileSync(new URL(`../public/${name}`, import.meta.url), "utf8");
const home = read("parallax.html");
const origin = "https://micaway.akashpanchal.com";
const jsonLd = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/;
const guideLinks = /href="(\/guides[^"]*)"/g;

test("the served homepage describes the same free preview as its public documentation", () => {
  const schema = JSON.parse(home.match(jsonLd)[1]);
  assert.equal(schema["@type"], "SoftwareApplication");
  assert.equal(schema.url, `${origin}/`);
  assert.ok(home.includes(`rel="canonical" href="${schema.url}"`));
  assert.equal(schema.offers.price, "0");
  assert.ok(home.includes(`href="${schema.offers.url}"`));
  assert.ok(
    read("product.md").includes(
      `Current version: ${schema.softwareVersion} developer preview`
    )
  );
  assert.ok(
    read("llms.txt").includes(
      `Current version: ${schema.softwareVersion} developer preview`
    )
  );
});

test("homepage guide links are discoverable from both indexes", () => {
  const sitemap = read("sitemap.xml");
  const summary = read("llms.txt");
  const paths = new Set(
    Array.from(home.matchAll(guideLinks), (match) => match[1])
  );
  assert.ok(paths.has("/guides"));
  assert.ok(paths.size > 1);
  for (const path of paths) {
    const url = origin + path;
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), url);
    assert.ok(summary.includes(`(${url})`), url);
  }
  assert.ok(read("robots.txt").includes(`Sitemap: ${origin}/sitemap.xml`));
});
