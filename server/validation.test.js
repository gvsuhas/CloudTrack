import test from "node:test";
import assert from "node:assert/strict";
import { resource, password } from "./validation.js";
const row = {
  name: " Web ",
  provider: "AWS",
  region: "Mumbai",
  type: "VM",
  monthlyCost: 1.25,
  status: "Running",
};
test("trims fields and excludes owner input", () => {
  assert.deepEqual(resource({ ...row, owner: "another" }), {
    ...row,
    name: "Web",
  });
});
test("rejects invalid resource values", () => {
  for (const change of [
    { name: " " },
    { region: {} },
    { status: "down" },
    { provider: "unknown" },
    ...[-1, 0.001, "1", null].map((monthlyCost) => ({ monthlyCost })),
  ])
    assert.throws(() => resource({ ...row, ...change }));
});
test("checks password length and bcrypt byte limit", () => {
  for (const input of ["short", "😀".repeat(20)])
    assert.throws(() => password(input));
});
