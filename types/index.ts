export type NavItem = {
  id: string;
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  placeholder: boolean;
};

export type PortfolioBannerStat = {
  value: string;
  label: string;
  placeholder?: boolean;
};

export type PortfolioBannerHighlight = {
  title: string;
  description: string;
  icon: string;
};

export type AboutFact = {
  label: string;
  placeholder: boolean;
};

export type ProfileAvailability = {
  status: string;
  modes: string[];
};

export type WorkplaceSceneId = "office" | "remote";

export type WorkplaceSceneAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type WorkplaceScene = {
  id: WorkplaceSceneId;
  background: WorkplaceSceneAsset;
  figure: WorkplaceSceneAsset;
};

export type Profile = {
  name: string;
  firstName: string;
  lastName: string;
  greeting: string;
  headline: string;
  positioning: string;
  intro: string;
  availability: ProfileAvailability;
  workplaceScenes: WorkplaceScene[];
  about: {
    title: string;
    paragraphs: string[];
    facts: AboutFact[];
  };
  stats: PortfolioBannerStat[];
  highlights: PortfolioBannerHighlight[];
  photo: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  email: {
    value: string;
    placeholder: boolean;
  };
  links: {
    github: SocialLink;
    linkedin: SocialLink;
    youtube: SocialLink;
    resume: SocialLink & {
      fileName: string;
      tooltip: string;
    };
  };
  contactCta: {
    title: string;
    description: string;
  };
};

export type ExperienceItem = {
  id: string;
  company: string;
  companyNote?: string;
  role: string;
  start: string;
  end: string;
  current: boolean;
  summary: string;
  placeholder: boolean;
};

export type SkillCategory = {
  id: string;
  title: string;
  skills: SkillItem[];
};

export type SkillItem = {
  name: string;
  icon: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  stack: string[];
  thumbnail: {
    src: string;
    alt: string;
  };
  githubUrl: string;
  liveUrl?: string;
  demoUrl: string;
  detailsHref: string;
  placeholder: boolean;
};

export type AiLearningResource = {
  label: string;
  href: string;
};

export type AiCapability = {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  definition: string;
  keyConcepts: string[];
  learningResources: AiLearningResource[];
  icon: string;
};

export type ProjectSystemDesign = {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  thumbnail: {
    src: string;
    alt: string;
  };
  placeholder?: boolean;
  diagram?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};
