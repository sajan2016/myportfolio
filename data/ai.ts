import type { AiCapability } from "@/types";

export const aiCapabilities: AiCapability[] = [
  {
    id: "rag",
    slug: "rag",
    title: "RAG Applications",
    subtitle: "Retrieval-Augmented Generation",
    definition:
      "Build AI applications that combine Large Language Models (LLMs) with external knowledge sources. RAG retrieves relevant information from documents, databases, or vector stores and provides contextual information to LLMs to generate accurate, relevant responses.",
    keyConcepts: [
      "Embeddings",
      "Vector databases",
      "Semantic search",
      "Chunking",
      "Reranking",
      "Retrieval pipelines",
      "Prompt engineering",
    ],
    learningResources: [
      {
        label: "LangChain – RAG tutorials",
        href: "https://docs.langchain.com/oss/python/langchain/rag",
      },
      {
        label: "LlamaIndex – Documentation",
        href: "https://developers.llamaindex.ai/python/framework/",
      },
      {
        label: "Pinecone – Learning centre",
        href: "https://www.pinecone.io/learn/",
      },
    ],
    icon: "rag",
  },
  {
    id: "agents",
    slug: "agents",
    title: "AI Agents",
    definition:
      "Develop autonomous AI-powered systems that can reason, plan, make decisions and execute tasks using tools and external APIs. AI agents can break complex objectives into smaller tasks, maintain context and dynamically choose the next action based on results.",
    keyConcepts: [
      "Agentic workflows",
      "Tool calling",
      "Planning",
      "Memory",
      "Multi-agent systems",
      "Orchestration",
      "Human-in-the-loop",
    ],
    learningResources: [
      {
        label: "LangGraph – Documentation",
        href: "https://docs.langchain.com/oss/python/langgraph/overview",
      },
      {
        label: "CrewAI – Documentation",
        href: "https://docs.crewai.com/",
      },
      {
        label: "Hugging Face – AI courses",
        href: "https://huggingface.co/learn",
      },
    ],
    icon: "agents",
  },
  {
    id: "mcp",
    slug: "mcp",
    title: "MCP Integration",
    subtitle: "Model Context Protocol",
    definition:
      "Integrate AI models with external tools, services and data sources using the Model Context Protocol. MCP provides a standardized way for AI applications to discover and interact with tools, access resources and execute external operations.",
    keyConcepts: [
      "MCP clients",
      "MCP servers",
      "Tools",
      "Resources",
      "Prompts",
      "Transports",
      "Authentication",
      "Integration",
    ],
    learningResources: [
      {
        label: "Model Context Protocol – Official documentation",
        href: "https://modelcontextprotocol.io/",
      },
      {
        label: "MCP TypeScript SDK – GitHub repository",
        href: "https://github.com/modelcontextprotocol/typescript-sdk",
      },
      {
        label: "Anthropic – Learning resources",
        href: "https://academy.claude.com/",
      },
    ],
    icon: "mcp",
  },
];

export function getAiCapability(slug: string) {
  return aiCapabilities.find((item) => item.slug === slug);
}
