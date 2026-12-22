// Run with: node --test src/lib/*.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { searchTopics } from "./handbook-search.ts";

const topic = (title, rule, lines, suggested = false) => ({
  href: title,
  guide: "Guide",
  title,
  context: "",
  rule,
  steps: [],
  suggested,
  lines,
});
const topics = [
  topic("Follow a request", "Send one id everywhere.", ["Log the token hash"]),
  topic("Verify a token", "Check it before you read it.", ["kubectl get pods"], true),
];
const titles = (q) => searchTopics(topics, q).map((t) => t.title);

test("an empty query shows the suggested topics", () => assert.deepEqual(titles("  "), ["Verify a token"]));
test("a title match comes before a match in the text", () =>
  assert.deepEqual(titles("TOKEN"), ["Verify a token", "Follow a request"]));
test("every word must match", () => assert.deepEqual(titles("token kubectl"), ["Verify a token"]));
test("a match outside the title and rule shows its line", () =>
  assert.equal(searchTopics(topics, "kubectl")[0].found, "kubectl get pods"));
test("no match gives an empty list", () => assert.deepEqual(titles("zebra"), []));
