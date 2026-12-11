import test from "node:test";
import assert from "node:assert/strict";
import questions from "../src/content/questions.json" with { type: "json" };
import { award, restore, giftGoal } from "../src/game/progress.ts";

test("20 distinct quantum mechanics questions with exactly one correct option", () => {
  assert.equal(questions.length, 20);
  assert.equal(new Set(questions.map((q) => q.id)).size, 20);
  assert.equal(new Set(questions.map((q) => q.prompt)).size, 20);
  assert.ok(questions.every((q) => q.subject === "量子力学"));
  for (const q of questions)
    assert.equal(q.options.filter((o) => o === q.answer).length, 1);
});
test("a question awards once and the game stops at five", () => {
  const progress = award([], "a");
  assert.equal(award(progress, "a"), progress);
  const full = questions.reduce((p, q) => award(p, q.id), []);
  assert.equal(full.length, giftGoal);
  assert.equal(award(full, "extra"), full);
});
test("restore drops obsolete or duplicate questions", () => {
  assert.deepEqual(restore(["a", "b", "a", "old"], ["a", "b"]), ["a", "b"]);
  assert.deepEqual(restore(null, ["a"]), []);
});
