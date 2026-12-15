"use strict";
const test = require("node:test");
const assert = require("node:assert");
const {
  parseFeedbackQuery,
  subjectForFeedback,
} = require("../src/assets/js/directory-feedback.js");

test("directory feedback query is limited to recognized kinds", () => {
  assert.deepStrictEqual(
    parseFeedbackQuery(
      "https://noburp.info/directory-feedback.html?kind=report&doctor=Dr+Jane+Smith&location=Toronto"
    ),
    { kind: "report", doctor: "Dr Jane Smith", location: "Toronto" }
  );
  assert.deepStrictEqual(
    parseFeedbackQuery("https://noburp.info/directory-feedback.html?kind=other"),
    { kind: "suggest", doctor: "", location: "" }
  );
});

test("directory feedback subjects identify the action and clinician", () => {
  assert.strictEqual(
    subjectForFeedback("report", "Dr Jane Smith"),
    "RCPD directory update: Dr Jane Smith"
  );
  assert.strictEqual(subjectForFeedback("suggest", ""), "RCPD directory suggestion");
});
