import { beforeEach, describe, expect, it } from "vitest";
import { addBooking, bookings } from "./bookings";

describe("bookings store", () => {
  beforeEach(() => {
    bookings.length = 0;
  });

  it("starts empty", () => {
    expect(bookings).toHaveLength(0);
  });

  it("adds a booking with a generated id and createdAt", () => {
    const booking = addBooking("agent-1", "therapy-1");
    expect(booking.id.length).toBeGreaterThan(0);
    expect(booking.agentId).toBe("agent-1");
    expect(booking.therapyId).toBe("therapy-1");
    expect(booking.createdAt.length).toBeGreaterThan(0);
  });

  it("grows the bookings array by one per call", () => {
    addBooking("agent-1", "therapy-1");
    addBooking("agent-2", "therapy-2");
    expect(bookings).toHaveLength(2);
  });
});
