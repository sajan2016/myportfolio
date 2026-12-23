import type { Profile } from "@/types";

export const profile: Profile = {
  name: "Sajan Gurung",
  firstName: "Sajan",
  lastName: "Gurung",
  greeting: "Hello, I'm",
  headline: "Tech Lead · Full-Stack Engineer",
  positioning: "Full-Stack Engineer | Tech Lead",
  intro:
    "I design, build and scale web and mobile applications using React, React Native, Next.js and Node.js. Passionate about clean architecture, developer productivity and building AI-powered solutions.",
  availability: {
    status: "Open to opportunities",
    modes: ["Remote", "Hybrid", "On-site"],
  },
  workplaceScenes: [
    {
      id: "office",
      background: {
        src: "/images/office_bg.webp",
        alt: "",
        width: 1672,
        height: 941,
      },
      figure: {
        src: "/images/office_sajan.webp",
        alt: "Sajan Gurung working from an office desk",
        width: 1200,
        height: 1097,
      },
    },
    {
      id: "remote",
      background: {
        src: "/images/remote_bg.webp",
        alt: "",
        width: 1672,
        height: 941,
      },
      figure: {
        src: "/images/remote_sajan.webp",
        alt: "Sajan Gurung working remotely from a home office",
        width: 1280,
        height: 928,
      },
    },
  ],
  about: {
    title: "About Me",
    paragraphs: [
      "I am a Full-Stack Engineer and Tech Lead with experience across frontend engineering, backend development, and application architecture.",
      "My work centers on building maintainable products, solving implementation problems carefully, and supporting teams with clear technical direction. Specific project outcomes should be added only after they are confirmed.",
    ],
    facts: [
      { label: "Location placeholder", placeholder: true },
      { label: "Education placeholder", placeholder: true },
      { label: "Tech Lead @ Tavant", placeholder: false },
      { label: "Interests placeholder", placeholder: true },
    ],
  },
  stats: [
    { value: "9+", label: "Years Experience" },
    { value: "—", label: "Projects", placeholder: true },
    { value: "Tech Lead", label: "Current Role" },
  ],
  highlights: [
    {
      title: "React & Next.js",
      description: "Modern, scalable frontends",
      icon: "react",
    },
    {
      title: "Node.js",
      description: "Reliable and scalable APIs",
      icon: "nodejs",
    },
    {
      title: "React Native",
      description: "Cross-platform mobile apps",
      icon: "react-native",
    },
    {
      title: "AI/LLM & Agents",
      description: "RAG, MCP, and real-world AI solutions",
      icon: "ai",
    },
  ],
  photo: {
    src: "/images/sajan-gurung-cutout.webp",
    alt: "Professional portrait of Sajan Gurung",
    width: 1308,
    height: 1203,
  },
  email: {
    value: "sajanmylife@gmail.com",
    placeholder: false,
  },
  links: {
    github: {
      label: "GitHub",
      href: "https://github.com/sajan2016",
      placeholder: false,
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/sajan-gurung-6180aa97/",
      placeholder: false,
    },
    youtube: {
      label: "YouTube",
      href: "",
      placeholder: true,
    },
    resume: {
      label: "Download Resume",
      href: "/resume/Sajan-Gurung-Fullstack-Software-Engineer-Resume.pdf",
      fileName: "Sajan-Gurung-Fullstack-Software-Engineer-Resume.pdf",
      tooltip: "Download my latest resume",
      placeholder: false,
    },
  },
  contactCta: {
    title: "Let's Build Something Meaningful Together",
    description:
      "I'm open to engineering conversations, collaboration, and roles where thoughtful full-stack work matters.",
  },
};
