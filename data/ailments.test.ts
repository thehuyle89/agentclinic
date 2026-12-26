import { describe, expect, it } from "vitest";
import { ailments } from "./ailments";
import { agents } from "./agents";

describe("ailments seed data", () => {
  it("has exactly one ailment per agent", () => {
    expect(ailments).toHaveLength(agents.length);
  });

  it("links every ailment to a real agent", () => {
    const agentIds = new Set(agents.map((agent) => agent.id));
    for (const ailment of ailments) {
      expect(agentIds.has(ailment.agentId)).toBe(true);
    }
  });

  it("gives every ailment a non-empty description", () => {
    for (const ailment of ailments) {
      expect(ailment.description.length).toBeGreaterThan(0);
    }
  });
});
