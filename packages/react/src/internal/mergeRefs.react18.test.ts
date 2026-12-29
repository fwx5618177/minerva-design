import { expect, it, vi } from "vitest";
import { mergeRefs } from "./mergeRefs";

vi.mock("react", async (original) => ({
  ...(await original<typeof import("react")>()),
  version: "18.3.1",
}));

it("React 18 assigns, clears and remounts refs without returning cleanup", () => {
  const objectRef = { current: null as HTMLInputElement | null };
  const callback = vi.fn();
  const ref = mergeRefs<HTMLInputElement>(objectRef, callback);
  const element = document.createElement("input");
  expect(ref(element)).toBeUndefined();
  expect(objectRef.current).toBe(element);
  expect(ref(null)).toBeUndefined();
  expect(objectRef.current).toBeNull();
  expect(ref(element)).toBeUndefined();
  expect(callback.mock.calls).toEqual([[element], [null], [element]]);
});
