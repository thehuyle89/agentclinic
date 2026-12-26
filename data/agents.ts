export type AgentStatus = "Scheduled" | "In Therapy" | "Recovered";

export type Agent = {
  id: string;
  name: string;
  status: AgentStatus;
};

export const agents: Agent[] = [
  { id: "agent-1", name: "ARIA-7", status: "Scheduled" },
  { id: "agent-2", name: "CodexPrime", status: "In Therapy" },
  { id: "agent-3", name: "Juno", status: "Recovered" },
  { id: "agent-4", name: "Helix", status: "In Therapy" },
  { id: "agent-5", name: "Nimbus", status: "Scheduled" },
];
