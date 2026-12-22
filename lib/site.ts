import { profile } from "@/data/profile";

const fallbackSiteUrl = "http://localhost:4000";

export const siteConfig = {
  name: profile.name,
  title: `${profile.name} | ${profile.headline}`,
  description: `${profile.name} is a ${profile.headline}. ${profile.intro}`,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl,
  locale: "en_US",
  ogImage: profile.photo.src,
} as const;

export const PLACEHOLDER_NOTICE =
  "Placeholder content. Replace with confirmed details before publishing.";
