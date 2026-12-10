import { strict as assert } from "node:assert";
import { test } from "node:test";
import { getSectionLineProgress } from "./sectionProgress";

test("section progress stays within the section and clamps at each end", () => {
  assert.equal(getSectionLineProgress(100, 200, 50), 0);
  assert.equal(getSectionLineProgress(100, 200, 200), 0.5);
  assert.equal(getSectionLineProgress(100, 200, 400), 1);
});

test("reduced motion fills segments and invalid geometry remains safe", () => {
  assert.equal(getSectionLineProgress(100, 200, 50, true), 1);
  assert.equal(getSectionLineProgress(0, 0, 10), 0);
  assert.equal(getSectionLineProgress(Number.NaN, 100, 50), 0);
});
