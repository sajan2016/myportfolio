import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "React Native", icon: "react-native" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    skills: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express.js", icon: "express" },
      { name: "REST APIs", icon: "api" },
      { name: "MongoDB", icon: "mongodb" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    skills: [
      { name: "AWS", icon: "aws" },
      { name: "GitHub Actions", icon: "github-actions" },
      { name: "CI/CD", icon: "cicd" },
      { name: "Nginx", icon: "nginx" },
    ],
  },
  {
    id: "ai",
    title: "AI & Tools",
    skills: [
      { name: "LLMs", icon: "llm" },
      { name: "RAG", icon: "rag" },
      { name: "AI Agents", icon: "agents" },
      { name: "MCP", icon: "mcp" },
    ],
  },
];
