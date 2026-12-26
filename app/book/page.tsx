import { agents } from "@/data/agents";
import { therapies } from "@/data/therapies";
import { bookSession } from "./actions";

export default function BookPage() {
  return (
    <section>
      <h2>Book a Session</h2>
      <form action={bookSession}>
        <label htmlFor="agentId">Agent</label>
        <select id="agentId" name="agentId">
          {agents.map((agent) => (
            <option key={agent.id} value={agent.id}>
              {agent.name}
            </option>
          ))}
        </select>

        <label htmlFor="therapyId">Therapy</label>
        <select id="therapyId" name="therapyId">
          {therapies.map((therapy) => (
            <option key={therapy.id} value={therapy.id}>
              {therapy.name}
            </option>
          ))}
        </select>

        <button type="submit">Book</button>
      </form>
    </section>
  );
}
