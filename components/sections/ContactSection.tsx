import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import {
  GitHubIcon,
  LinkedInIcon,
} from "@/components/icons/BrandIcons";
import { Button } from "@/components/ui/Button";
import { profile } from "@/data/profile";

const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email.value)}`;

export function ContactSection() {
  return (
    <section
      id="contact"
      className="contact-panel section-anchor relative isolate overflow-hidden rounded-2xl border border-accent/30 p-5 shadow-glow"
    >
      <div className="contact-panel__media pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/contact-constellation.jpg"
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 420px"
          className="contact-panel__image"
        />
        <div className="contact-panel__overlay absolute inset-0" />
      </div>
      <div className="relative z-10">
        <h2 className="font-display text-xl font-semibold leading-7">
          {profile.contactCta.title}
        </h2>
        <p className="contact-panel__muted mt-3 text-sm leading-6">
          {profile.contactCta.description}
        </p>
        <div className="mt-5">
          <Button href={gmailComposeHref} variant="light">
            <Mail className="size-4" aria-hidden="true" />
            Get in Touch
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
        <div className="contact-panel__muted mt-5 flex items-center gap-3">
          {profile.links.linkedin.href ? (
            <a
              href={profile.links.linkedin.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn"
            >
              <LinkedInIcon className="size-4" />
            </a>
          ) : (
            <span title="LinkedIn link pending" aria-label="LinkedIn link pending">
              <LinkedInIcon className="size-4" />
            </span>
          )}
          {profile.links.github.href ? (
            <a
              href={profile.links.github.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
            >
              <GitHubIcon className="size-4" />
            </a>
          ) : (
            <span title="GitHub link pending" aria-label="GitHub link pending">
              <GitHubIcon className="size-4" />
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
