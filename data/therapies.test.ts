import { describe, expect, it } from "vitest";
import { therapies } from "./therapies";

describe("therapies seed data", () => {
  it("has a non-empty catalog", () => {
    expect(therapies.length).toBeGreaterThan(0);
  });

  it("gives every therapy a non-empty id, name, and description", () => {
    for (const therapy of therapies) {
      expect(therapy.id.length).toBeGreaterThan(0);
      expect(therapy.name.length).toBeGreaterThan(0);
      expect(therapy.description.length).toBeGreaterThan(0);
    }
  });

  it("gives every therapy a unique id", () => {
    const ids = therapies.map((therapy) => therapy.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
