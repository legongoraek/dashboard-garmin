import assert from "node:assert/strict";
import { test } from "node:test";
import { injectApp, splitPrerenderedApp } from "./prerender.mjs";

const shell = '<html><head><title>G</title></head><body><div id="root"></div></body></html>';

test("injects the rendered landing and hoists deduplicated styles to <head>", () => {
  const app = '<style data-emotion="css a">.a{x:1}</style><main class="a"><h1>Garmin Dashboard</h1></main><style data-emotion="css a">.a{x:1}</style>';
  const html = injectApp(shell, app);
  assert.match(html, /<style data-prerender>\.a\{x:1\}<\/style><\/head>/);
  assert.match(html, /<div id="root"><main class="a"><h1>Garmin Dashboard<\/h1><\/main><\/div>/);
});

test("rejects output without exactly one h1", () => {
  assert.throws(() => injectApp(shell, "<main></main>"), /one h1/);
});

test("splitPrerenderedApp leaves markup without styles untouched", () => {
  assert.deepEqual(splitPrerenderedApp("<p>x</p>"), { body: "<p>x</p>", head: "" });
});
