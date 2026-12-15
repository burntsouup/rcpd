"use strict";
const test = require("node:test");
const assert = require("node:assert");
const configure = require("../.eleventy.js");

const filters = {};
configure({
  addPassthroughCopy() {},
  addWatchTarget() {},
  addFilter(name, fn) {
    filters[name] = fn;
  },
  addShortcode() {},
});

test("phone links strip formatting and preserve extensions", () => {
  assert.strictEqual(filters.telHref("(416) 864-5278"), "tel:4168645278");
  assert.strictEqual(filters.telHref("+1 905-522-1155 ext 37793"), "tel:+19055221155;ext=37793");
  assert.strictEqual(filters.telHref(""), "");
});

test("verified dates render as a month and year", () => {
  assert.strictEqual(filters.monthYear("2026-12-15"), "December 2026");
  assert.strictEqual(filters.monthYear("not-a-date"), "");
});

test("directory feedback links preserve the action and clinician context", () => {
  assert.strictEqual(
    filters.feedbackHref("suggest"),
    "/directory-feedback.html?kind=suggest"
  );
  assert.strictEqual(
    filters.feedbackHref("report", {
      name: "Dr Jane Smith",
      location: "Boston, Massachusetts, United States",
    }),
    "/directory-feedback.html?kind=report&doctor=Dr+Jane+Smith&location=Boston%2C+Massachusetts%2C+United+States"
  );
});
