import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { gzipSync } from "node:zlib";
import { root } from "./helpers.mjs";

const html = readFileSync(`${root}/.next/server/app/index.html`, "utf8");
const markup = html.replace(/<script\b[^]*?<\/script>/g, "");

test("úvodní stránka se vejde do 60 kB po kompresi", () => {
  const kb = gzipSync(html).length / 1000;
  assert.ok(kb < 60, `${kb.toFixed(1)} kB`);
});

test("každá krajina je v HTML jednou a všechny odkazy na ni vedou", () => {
  const defined = [...markup.matchAll(/ id="(krajina-[\w-]+)"/g)].map((m) => m[1]);
  const used = [...markup.matchAll(/<use href="#([\w-]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(defined).size, defined.length);
  assert.ok(used.length > defined.length);
  assert.deepEqual([...new Set(used)].sort(), [...defined].sort());
});
