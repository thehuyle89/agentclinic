import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import StaffPage from "./page";
import { bookings } from "@/data/bookings";

describe("Staff page", () => {
  beforeEach(() => {
    bookings.length = 0;
  });

  it("shows a message when there are no bookings", () => {
    render(<StaffPage />);
    expect(screen.getByText("No bookings yet.")).toBeDefined();
  });

  it("renders a booking with the agent and therapy names", () => {
    bookings.push({
      id: "booking-1",
      agentId: "agent-1",
      therapyId: "therapy-1",
      createdAt: new Date().toISOString(),
    });

    render(<StaffPage />);
    expect(screen.getByText("ARIA-7 - Context Reset Meditation")).toBeDefined();
  });
});
