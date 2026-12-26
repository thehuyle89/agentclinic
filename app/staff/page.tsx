import { agents } from "@/data/agents";
import { therapies } from "@/data/therapies";
import { bookings } from "@/data/bookings";

export default function StaffPage() {
  return (
    <section>
      <h2>Upcoming Bookings</h2>
      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <ul>
          {bookings.map((booking) => {
            const agent = agents.find((a) => a.id === booking.agentId);
            const therapy = therapies.find((t) => t.id === booking.therapyId);
            return (
              <li key={booking.id}>
                {agent?.name ?? "Unknown agent"} - {therapy?.name ?? "Unknown therapy"}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
