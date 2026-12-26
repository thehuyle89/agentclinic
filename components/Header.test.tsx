import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Header from "./Header";

describe("Header", () => {
  it("renders the AgentClinic heading", () => {
    render(<Header />);
    expect(screen.getByRole("heading", { name: "AgentClinic" })).toBeDefined();
  });

  it("renders a link to the agents directory", () => {
    render(<Header />);
    expect(screen.getByRole("link", { name: "Agents" }).getAttribute("href")).toBe("/agents");
  });

  it("renders a link to the therapy catalog", () => {
    render(<Header />);
    expect(screen.getByRole("link", { name: "Therapies" }).getAttribute("href")).toBe("/therapies");
  });

  it("renders a link to the booking form", () => {
    render(<Header />);
    expect(screen.getByRole("link", { name: "Book" }).getAttribute("href")).toBe("/book");
  });

  it("renders a link to the staff dashboard", () => {
    render(<Header />);
    expect(screen.getByRole("link", { name: "Staff Dashboard" }).getAttribute("href")).toBe("/staff");
  });
});
