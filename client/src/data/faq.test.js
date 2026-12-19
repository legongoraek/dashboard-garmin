import assert from "node:assert/strict";
import { test } from "node:test";
import { FAQ, faqJsonLd } from "./faq.js";

test("FAQ JSON-LD mirrors the visible questions and answers", () => {
  const ld = JSON.parse(faqJsonLd());
  assert.equal(ld["@type"], "FAQPage");
  assert.ok(FAQ.length >= 3);
  assert.deepEqual(ld.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]), FAQ.map((f) => [f.q, f.a]));
});
