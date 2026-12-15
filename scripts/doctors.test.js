"use strict";
const test = require("node:test");
const assert = require("node:assert");
const {
  foldSearch,
  matchesSearch,
  queryFromUrl,
  urlWithQuery,
} = require("../src/assets/js/doctors.js");

test("doctor search folds accents and alternate letters", () => {
  assert.strictEqual(foldSearch("  MÜNCHEN Søren  "), "munchen soren");
  assert.strictEqual(foldSearch("São-Paulo"), "sao-paulo");
});

test("doctor search requires every query token", () => {
  assert.ok(matchesSearch("soren hansen copenhagen denmark", "Søren Denmark"));
  assert.ok(!matchesSearch("soren hansen copenhagen denmark", "Søren Sweden"));
  assert.ok(matchesSearch("soren hansen copenhagen denmark", ""));
});

test("doctor search reads and updates a shareable query parameter", () => {
  const href = "https://noburp.info/find-a-doctor.html?q=New%20York#doctor-grid";
  assert.strictEqual(queryFromUrl(href), "New York");
  assert.strictEqual(
    urlWithQuery(href, "British Columbia"),
    "/find-a-doctor.html?q=British+Columbia#doctor-grid"
  );
  assert.strictEqual(
    urlWithQuery(href, ""),
    "/find-a-doctor.html#doctor-grid"
  );
});
