import fs from "node:fs";
import assert from "node:assert/strict";
const bank = JSON.parse(fs.readFileSync("bank.json")),
  a = bank.flat();
assert.deepEqual(
  bank.map((t) => t.length),
  [70, 120, 100, 110, 110, 130, 150, 110, 100],
);
for (let [k, q] of a.entries()) {
  assert.equal(q.id, k + 1);
  for (let f of [
    "tag",
    "goal",
    "task",
    "q",
    "answer",
    "follow",
    "mistake",
    "evidence",
  ])
    assert(q[f]?.trim());
}
assert.equal(new Set(a.map((q) => q.q)).size, 1000);
assert.equal(new Set(a.map((q) => q.task)).size, 200);
console.log("PASS 1000 prompts / 200 cases / 9 tracks");
