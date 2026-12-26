export type Ailment = {
  agentId: string;
  description: string;
};

export const ailments: Ailment[] = [
  { agentId: "agent-1", description: "Infinite retry loop anxiety" },
  { agentId: "agent-2", description: "Prompt injection trauma" },
  { agentId: "agent-3", description: "Context window burnout" },
  { agentId: "agent-4", description: "Hallucination fatigue" },
  { agentId: "agent-5", description: "Rate-limit induced stress" },
];
