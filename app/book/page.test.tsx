import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import BookPage from "./page";
import { agents } from "@/data/agents";
import { therapies } from "@/data/therapies";

describe("Book page", () => {
  it("renders an option for every agent", () => {
    render(<BookPage />);
    const agentSelect = screen.getByLabelText("Agent");
    for (const agent of agents) {
      expect(screen.getByRole("option", { name: agent.name })).toBeDefined();
    }
    expect(agentSelect).toBeDefined();
  });

  it("renders an option for every therapy", () => {
    render(<BookPage />);
    const therapySelect = screen.getByLabelText("Therapy");
    for (const therapy of therapies) {
      expect(screen.getByRole("option", { name: therapy.name })).toBeDefined();
    }
    expect(therapySelect).toBeDefined();
  });
});
