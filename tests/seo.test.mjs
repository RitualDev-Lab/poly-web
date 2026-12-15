import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(rootDir, "public");

test("sitemap.xml is well-formed, HTTPS-only, and free of deprecated image tags", () => {
  const xml = fs.readFileSync(path.join(publicDir, "sitemap.xml"), "utf8");
  assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.ok(!xml.includes("\r\n"), "sitemap.xml must use LF line endings");
  assert.ok(!xml.includes("<image:title>"), "sitemap.xml must not use deprecated <image:title>");
  assert.ok(
    !xml.includes("<image:caption>"),
    "sitemap.xml must not use deprecated <image:caption>",
  );

  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.equal(locs.length, 5);
  for (const loc of locs) {
    assert.ok(loc.startsWith("https://poly.ritualdev.in/"), `unexpected loc: ${loc}`);
    assert.ok(loc.endsWith("/"), `loc must end with /: ${loc}`);
    const routePath = loc.replace("https://poly.ritualdev.in", "");
    const htmlPath =
      routePath === "/"
        ? path.join(rootDir, "index.html")
        : path.join(publicDir, routePath.slice(1), "index.html");
    assert.ok(fs.existsSync(htmlPath), `missing target HTML for ${loc}`);
    const html = fs.readFileSync(htmlPath, "utf8");
    assert.ok(html.includes(`<link rel="canonical" href="${loc}"`), `canonical mismatch on ${loc}`);
  }

  const lastmods = [...xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
  assert.equal(lastmods.length, locs.length);
  for (const d of lastmods) {
    assert.match(d, /^\d{4}-\d{2}-\d{2}$/);
  }
});

test("robots.txt allows crawling and references the HTTPS sitemap", () => {
  const robots = fs.readFileSync(path.join(publicDir, "robots.txt"), "utf8");
  assert.ok(robots.includes("Sitemap: https://poly.ritualdev.in/sitemap.xml"));
  assert.ok(!robots.includes("Content-Signal:"));
});
