import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import AgentsPage from "./page";
import { agents } from "@/data/agents";
import { ailments } from "@/data/ailments";

describe("Agents page", () => {
  it("renders every agent's name, status, and current ailment", () => {
    render(<AgentsPage />);
    for (const agent of agents) {
      const ailment = ailments.find((a) => a.agentId === agent.id);
      const expectedText = `${agent.name} - ${agent.status} - ${ailment?.description}`;
      expect(screen.getByText(expectedText)).toBeDefined();
    }
  });
});
