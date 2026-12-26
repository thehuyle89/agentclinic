import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import TherapiesPage from "./page";
import { therapies } from "@/data/therapies";

describe("Therapies page", () => {
  it("renders every therapy's name", () => {
    render(<TherapiesPage />);
    for (const therapy of therapies) {
      expect(screen.getByText(therapy.name)).toBeDefined();
    }
  });
});
