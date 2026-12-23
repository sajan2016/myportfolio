"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";
import {
  GitHubIcon,
  LinkedInIcon,
  LogoMark,
  YouTubeIcon,
} from "@/components/icons/BrandIcons";
import { ThemeSwitcher } from "@/components/theme/ThemeSwitcher";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const socialIcons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  youtube: YouTubeIcon,
} as const;

function getRouteActiveId(pathname: string) {
  if (pathname.startsWith("/ai")) {
    return "ai";
  }
  if (pathname.startsWith("/projects")) {
    return "projects";
  }
  if (pathname.startsWith("/viewsystemdesign")) {
    return "architecture";
  }
  return "";
}

function scrollToSection(sectionId: string) {
  const section = document.getElementById(sectionId);
  if (!section) {
    return false;
  }

  section.scrollIntoView({ behavior: "instant", block: "start" });
  const rect = section.getBoundingClientRect();
  return rect.height > 0 && rect.top >= 0 && rect.top < 180;
}

function scrollToSectionWithRetry(sectionId: string) {
  [0, 50, 150, 300, 600, 1000].forEach((delay) => {
    window.setTimeout(() => {
      scrollToSection(sectionId);
    }, delay);
  });
}

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [homeActiveId, setHomeActiveId] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = isHome ? homeActiveId : getRouteActiveId(pathname);

  useEffect(() => {
    if (!isHome) {
      return;
    }

    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setHomeActiveId(visible.target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.15, 0.35, 0.6],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome, pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="site-header sticky top-0 z-50 border-b border-hairline bg-navy-950/92">
      <Container className="flex h-16 items-center justify-between gap-3">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-ink">
          <LogoMark className="size-7 text-accent" />
          <span className="whitespace-nowrap font-display text-sm font-semibold tracking-wide">
            {profile.name}
          </span>
        </Link>

        <nav
          className="site-nav hidden items-center gap-0.5 rounded-full border border-hairline bg-navy-900/90 px-1.5 py-1.5 shadow-[0_8px_24px_rgb(15_23_42_/_0.06)] lg:flex"
          aria-label="Primary"
        >
          {navigation.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  "relative whitespace-nowrap rounded-full px-2 py-1.5 text-sm transition-[color,background-color,transform] duration-200 hover:bg-overlay",
                  isActive ? "text-ink" : "text-muted hover:text-ink",
                )}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setHomeActiveId(item.id)}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-ink transition-opacity",
                    isActive ? "opacity-100" : "opacity-0",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <div className="hidden items-center gap-2 xl:flex">
          {(
            [
              ["github", profile.links.github],
              ["linkedin", profile.links.linkedin],
              ["youtube", profile.links.youtube],
            ] as const
          ).map(([key, link]) => {
            const Icon = socialIcons[key];
            const content = (
              <span className="inline-flex size-8 items-center justify-center rounded-full border border-hairline text-muted">
                <Icon className="size-3.5" />
              </span>
            );

            if (!link.href) {
              return (
                <span
                  key={key}
                  title={`${link.label} link pending`}
                  aria-label={`${link.label} link pending`}
                >
                  {content}
                </span>
              );
            }

            return (
              <a
                key={key}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={link.label}
                className="text-muted transition-colors hover:text-ink"
              >
                {content}
              </a>
            );
          })}
          </div>

          <ThemeSwitcher />

          <Button
            href={profile.links.resume.href || undefined}
            download={profile.links.resume.fileName}
            disabled={!profile.links.resume.href}
            variant="light"
            className="whitespace-nowrap px-3"
            title={profile.links.resume.tooltip}
          >
            {profile.links.resume.label}
            <Download className="size-3.5" aria-hidden="true" />
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeSwitcher />
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-lg border border-hairline text-ink"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            <span className="sr-only">Toggle navigation</span>
          </button>
        </div>
      </Container>

      {menuOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-hairline bg-navy-950 lg:hidden"
        >
          <Container className="flex flex-col gap-1 py-4">
            {navigation.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm text-muted hover:bg-overlay hover:text-ink"
                onClick={() => {
                  document.body.style.overflow = "";
                  setMenuOpen(false);
                  const hashIndex = item.href.indexOf("#");
                  if (hashIndex >= 0) {
                    scrollToSectionWithRetry(item.href.slice(hashIndex + 1));
                  }
                }}
              >
                {item.label}
              </Link>
            ))}
            <Button
              href={profile.links.resume.href || undefined}
              download={profile.links.resume.fileName}
              disabled={!profile.links.resume.href}
              variant="light"
              className="mt-3"
              title={profile.links.resume.tooltip}
            >
              {profile.links.resume.label}
              <Download className="size-3.5" aria-hidden="true" />
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
