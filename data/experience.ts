import type { ExperienceItem } from "@/types";

export const experienceCta = {
  eyebrow: "OPEN TO NEW OPPORTUNITIES",
  heading: "The next chapter?",
  message: "I'd love to be part of your team.",
  supporting:
    "I'm looking forward to building meaningful products, solving challenging problems and creating impact together.",
  actionLabel: "Let's connect",
  href: "/#contact",
} as const;

export const experience: ExperienceItem[] = [
  {
    id: "tavant",
    company: "Tavant",
    role: "Tech Lead",
    start: "Dec 2020",
    end: "Present",
    current: true,
    summary:
      "Placeholder description. Confirm Tech Lead responsibilities, team scope, and delivery context before publishing.",
    placeholder: true,
  },
  {
    id: "digiapt",
    company: "Digiapt",
    role: "Senior Software Engineer",
    start: "Mar 2017",
    end: "Sep 2020",
    current: false,
    summary:
      "Placeholder description. Confirm Senior Software Engineer responsibilities and project context before publishing.",
    placeholder: true,
  },
];
