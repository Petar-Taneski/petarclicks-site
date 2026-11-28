import { describe, it, expect } from "vitest";
import { workflowSchema, workflows } from "../src/content/workflows";
import { digitSequence } from "../src/features/session-counter";
describe("content boundaries", () => {
  it("rejects incomplete workflow diagrams", () => {
    expect(
      workflowSchema.safeParse({ ...workflows[0], steps: [] }).success,
    ).toBe(false);
  });
});
describe("split flap sequences", () => {
  it("turns left eight times and right ten, landing on 80", () => {
    expect(digitSequence(8)).toEqual(["1", "2", "3", "4", "5", "6", "7", "8"]);
    expect(digitSequence(10)).toEqual([
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "0",
    ]);
  });
});
