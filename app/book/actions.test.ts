import { beforeEach, describe, expect, it } from "vitest";
import { bookSession } from "./actions";
import { bookings } from "@/data/bookings";

describe("bookSession action", () => {
  beforeEach(() => {
    bookings.length = 0;
  });

  it("adds a booking from the submitted form data", async () => {
    const formData = new FormData();
    formData.set("agentId", "agent-1");
    formData.set("therapyId", "therapy-1");

    await bookSession(formData).catch(() => {
      // next/navigation's redirect() throws by design to halt rendering.
    });

    expect(bookings).toHaveLength(1);
    expect(bookings[0].agentId).toBe("agent-1");
    expect(bookings[0].therapyId).toBe("therapy-1");
  });
});
