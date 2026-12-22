import { profile } from "@/data/profile";

const fallbackSiteUrl = "http://localhost:4000";
// process.env.NEXT_PUBLIC_SITE_URL ?? 
export const siteConfig = {
  name: profile.name,
  title: `${profile.name} | ${profile.headline}`,
  description: `${profile.name} is a ${profile.headline}. ${profile.intro}`,
  url: fallbackSiteUrl,
  locale: "en_US",
  ogImage: profile.photo.src,
} as const;

export const PLACEHOLDER_NOTICE =
  "Placeholder content. Replace with confirmed details before publishing.";
