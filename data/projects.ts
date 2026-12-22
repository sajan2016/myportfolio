import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "placeholder-project-01",
    title: "Snake Game",
    description:
      "Placeholder content. Replace with a confirmed project and an accurate public description.",
    stack: ["React", "Node.js", "AWS"],
    thumbnail: {
      src: "/images/snake-game.svg",
      alt: "Snake game board with a green snake and red apple",
    },
    githubUrl: "https://github.com/sajan2016/snakegame",
    demoUrl: "http://sajandev.com/snake",
    detailsHref: "",
    placeholder: false,
  },
  {
    id: "placeholder-project-02",
    title: "Project Two",
    description:
      "Placeholder content. Do not treat this card as a completed public product.",
    stack: ["React Native", "TypeScript"],
    thumbnail: {
      src: "/images/project-placeholder.svg",
      alt: "Placeholder thumbnail for project two",
    },
    githubUrl: "",
    demoUrl: "",
    detailsHref: "#projects",
    placeholder: true,
  },
  {
    id: "placeholder-project-03",
    title: "Project Three",
    description:
      "Placeholder content. Internal enterprise work should not be presented as a public product.",
    stack: ["Next.js", "AI", "RAG"],
    thumbnail: {
      src: "/images/project-placeholder.svg",
      alt: "Placeholder thumbnail for project three",
    },
    githubUrl: "",
    demoUrl: "",
    detailsHref: "#projects",
    placeholder: true,
  },
];
