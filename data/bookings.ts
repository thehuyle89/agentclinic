export type Booking = {
  id: string;
  agentId: string;
  therapyId: string;
  createdAt: string;
};

export const bookings: Booking[] = [];

export function addBooking(agentId: string, therapyId: string): Booking {
  const booking: Booking = {
    id: `booking-${bookings.length + 1}`,
    agentId,
    therapyId,
    createdAt: new Date().toISOString(),
  };
  bookings.push(booking);
  return booking;
}
