import { describe, expect, it } from "vitest";
import { agents, type AgentStatus } from "./agents";

const VALID_STATUSES: AgentStatus[] = ["Scheduled", "In Therapy", "Recovered"];

describe("agents seed data", () => {
  it("has exactly 5 agents", () => {
    expect(agents).toHaveLength(5);
  });

  it("gives every agent a non-empty id", () => {
    for (const agent of agents) {
      expect(agent.id.length).toBeGreaterThan(0);
    }
  });

  it("gives every agent a unique id", () => {
    const ids = agents.map((agent) => agent.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("gives every agent a non-empty name", () => {
    for (const agent of agents) {
      expect(agent.name).toEqual(expect.any(String));
      expect(agent.name.length).toBeGreaterThan(0);
    }
  });

  it("gives every agent a valid status", () => {
    for (const agent of agents) {
      expect(VALID_STATUSES).toContain(agent.status);
    }
  });
});
