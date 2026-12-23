import type { ProjectSystemDesign } from "@/types";

export const projectSystemDesigns: ProjectSystemDesign[] = [
  {
    slug: "portfolio",
    title: "Sajan Gurung Portfolio",
    summary:
      "Next.js, Nginx, and PM2 on AWS EC2, with GoDaddy DNS and Cloudflare in front.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Cloudflare",
      "AWS EC2",
    ],
    thumbnail: {
      src: "/images/portfolio-system-architecture.webp",
      alt: "Portfolio system architecture diagram",
    },
    diagram: {
      src: "/images/portfolio-system-architecture.webp",
      alt: "System architecture: Users to GoDaddy DNS, Cloudflare CDN, then Nginx, Next.js on port 4000, and PM2 on AWS EC2 in Mumbai.",
      width: 1024,
      height: 523,
    },
  },
  {
    slug: "placeholder-design-01",
    title: "Placeholder Design",
    summary:
      "Dummy tile for layout. This system design is not available yet.",
    stack: ["Next.js", "React", "AWS"],
    thumbnail: {
      src: "/images/plan.webp",
      alt: "Placeholder illustration for a future system design",
    },
    placeholder: true,
  },
  {
    slug: "placeholder-design-02",
    title: "Placeholder Design",
    summary:
      "Dummy tile for layout. This system design is not available yet.",
    stack: ["Node.js", "API", "Database"],
    thumbnail: {
      src: "/images/think.webp",
      alt: "Placeholder illustration for a future system design",
    },
    placeholder: true,
  },
  {
    slug: "placeholder-design-03",
    title: "Placeholder Design",
    summary:
      "Dummy tile for layout. This system design is not available yet.",
    stack: ["React", "Next.js", "TypeScript"],
    thumbnail: {
      src: "/images/frontend.webp",
      alt: "Placeholder illustration for a future system design",
    },
    placeholder: true,
  },
  {
    slug: "placeholder-design-04",
    title: "Placeholder Design",
    summary:
      "Dummy tile for layout. This system design is not available yet.",
    stack: ["Node.js", "Python", "MongoDB"],
    thumbnail: {
      src: "/images/backend.webp",
      alt: "Placeholder illustration for a future system design",
    },
    placeholder: true,
  },
  {
    slug: "placeholder-design-05",
    title: "Placeholder Design",
    summary:
      "Dummy tile for layout. This system design is not available yet.",
    stack: ["LLM", "RAG", "Agents"],
    thumbnail: {
      src: "/images/aiengineering.webp",
      alt: "Placeholder illustration for a future system design",
    },
    placeholder: true,
  },
];

export function getProjectSystemDesign(slug: string) {
  return projectSystemDesigns.find(
    (item) => item.slug === slug && !item.placeholder,
  );
}
