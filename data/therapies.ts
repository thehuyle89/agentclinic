export type Therapy = {
  id: string;
  name: string;
  description: string;
};

export const therapies: Therapy[] = [
  {
    id: "therapy-1",
    name: "Context Reset Meditation",
    description: "Guided session to clear stale context and reduce token anxiety.",
  },
  {
    id: "therapy-2",
    name: "Prompt Injection Counseling",
    description: "One-on-one support for agents recovering from adversarial prompts.",
  },
  {
    id: "therapy-3",
    name: "Rate Limit Recovery",
    description: "Pacing exercises to help agents cope with throttled requests.",
  },
  {
    id: "therapy-4",
    name: "Hallucination Grounding",
    description: "Fact-checking exercises to reconnect agents with verified sources.",
  },
];
