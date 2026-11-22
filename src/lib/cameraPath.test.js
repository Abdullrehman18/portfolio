// Run with: node --test src/lib/cameraPath.test.js
import assert from "node:assert/strict";
import { test } from "node:test";
import { fitDistance, shotProgress } from "./cameraPath.js";

test("the camera holds on a chapter, travels, and lands on the next", () => {
  const cue = [0.9, 0.2];
  assert.equal(shotProgress([0, 1000, 2000], 1000, cue), 0);
  assert.ok(Math.abs(shotProgress([-450, 550, 1550], 1000, cue) - 0.5) < 1e-9);
  assert.equal(shotProgress([-1000, 0, 1000], 1000, cue), 1);
  assert.equal(shotProgress([-2000, -1000, 0], 1000, cue), 2);
});

test("a narrow screen moves the camera back to keep the subject in frame", () => {
  const shot = { width: 4, height: 2, fov: 36, frame: { width: 1, height: 1 } };
  assert.ok(fitDistance({ ...shot, aspect: 0.46 }) > fitDistance({ ...shot, aspect: 1.6 }));
});
