import type { AiCapability } from "@/types";

export const aiCapabilities: AiCapability[] = [
  {
    id: "rag",
    title: "RAG Applications",
    description:
      "Editable overview of retrieval-augmented generation. Confirm implementation experience before publishing specific claims.",
    icon: "rag",
    placeholder: true,
  },
  {
    id: "agents",
    title: "AI Agents",
    description:
      "Editable overview of agent workflows. Keep this copy limited to confirmed work.",
    icon: "agents",
    placeholder: true,
  },
  {
    id: "mcp",
    title: "MCP Integration",
    description:
      "Editable overview of Model Context Protocol integrations. Treat this as a capability area until implementations are confirmed.",
    icon: "mcp",
    placeholder: true,
  },
];
