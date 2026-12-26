export type AgentStatus = "Scheduled" | "In Therapy" | "Recovered";

export type Agent = {
  name: string;
  status: AgentStatus;
};

export const agents: Agent[] = [
  { name: "ARIA-7", status: "Scheduled" },
  { name: "CodexPrime", status: "In Therapy" },
  { name: "Juno", status: "Recovered" },
  { name: "Helix", status: "In Therapy" },
  { name: "Nimbus", status: "Scheduled" },
];
