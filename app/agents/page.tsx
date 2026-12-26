import { agents } from "@/data/agents";
import { ailments } from "@/data/ailments";

export default function AgentsPage() {
  return (
    <section>
      <h2>Agents</h2>
      <ul>
        {agents.map((agent) => {
          const ailment = ailments.find((a) => a.agentId === agent.id);
          return (
            <li key={agent.id}>
              {agent.name} - {agent.status}
              {ailment ? ` - ${ailment.description}` : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
