import type { ArchitectureNodeDetail } from "@/types";

export const architectureNodes: ArchitectureNodeDetail[] = [
  {
    id: "user",
    label: "User",
    technology: "Client",
    summary:
      "People interact with the product through a browser or mobile client. This node represents the entry point of the request flow.",
  },
  {
    id: "frontend",
    label: "React / Next.js",
    technology: "Frontend",
    summary:
      "The frontend renders the interface, manages client interactions, and communicates with backend services over HTTP.",
  },
  {
    id: "backend",
    label: "Node.js",
    technology: "API",
    summary:
      "The Node.js service handles REST API requests, application logic, and coordination with the database.",
  },
  {
    id: "database",
    label: "MongoDB",
    technology: "Database",
    summary:
      "MongoDB stores application data. Access stays behind the API rather than being exposed directly to the client.",
  },
];
