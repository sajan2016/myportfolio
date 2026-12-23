"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ExperienceCard } from "@/components/experience/ExperienceCard";
import { ExperienceCta } from "@/components/experience/ExperienceCta";
import { experience } from "@/data/experience";
import "./ExperienceJourney.css";

const HOLD_SECONDS = 1.45;
const CTA_HOLD_SECONDS = 5.2;

function layoutTimelineLine(
  list: HTMLOListElement,
  line: HTMLElement,
  nodes: HTMLElement[],
) {
  if (nodes.length === 0) {
    return;
  }

  const listRect = list.getBoundingClientRect();
  const first = nodes[0].getBoundingClientRect();
  const last = nodes[nodes.length - 1].getBoundingClientRect();
  const top = first.top + first.height / 2 - listRect.top;
  const bottom = last.top + last.height / 2 - listRect.top;

  line.style.top = `${top}px`;
  line.style.height = `${Math.max(bottom - top, 0)}px`;
}

export function ExperienceJourney() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const list = root.querySelector<HTMLOListElement>("[data-experience-list]");
    const line = root.querySelector<HTMLElement>("[data-experience-line]");
    const timelineLayer = root.querySelector<HTMLElement>(
      "[data-experience-timeline]",
    );
    const ctaLayer = root.querySelector<HTMLElement>("[data-experience-cta]");
    const wash = root.querySelector<HTMLElement>("[data-experience-wash]");
    const nodes = gsap.utils.toArray<HTMLElement>(
      root.querySelectorAll("[data-experience-node]"),
    );
    const cards = gsap.utils.toArray<HTMLElement>(
      root.querySelectorAll("[data-experience-card]"),
    );
    const ctaItems = gsap.utils.toArray<HTMLElement>(
      root.querySelectorAll("[data-cta-item]"),
    );

    if (!list || !line || !timelineLayer || !ctaLayer || !wash) {
      return;
    }

    let timeline: gsap.core.Timeline | null = null;
    let visible = false;
    let pageActive = document.visibilityState === "visible";

    const showStatic = () => {
      root.classList.remove("experience-journey--motion", "experience-journey--cta");
      root.classList.add("experience-journey--static");
      gsap.set([timelineLayer, ctaLayer, wash, line, ...nodes, ...cards, ...ctaItems], {
        clearProps: "all",
      });
      layoutTimelineLine(list, line, nodes);
      ctaLayer.removeAttribute("aria-hidden");
      ctaLayer.inert = false;
    };

    const setMotionInitialState = () => {
      const travel = mobileQuery.matches ? 10 : 14;
      root.classList.remove("experience-journey--static", "experience-journey--cta");
      root.classList.add("experience-journey--motion");
      layoutTimelineLine(list, line, nodes);
      gsap.set(wash, { autoAlpha: 0 });
      gsap.set(timelineLayer, { opacity: 1, y: 0 });
      gsap.set(ctaLayer, { autoAlpha: 0, y: 10 });
      gsap.set(ctaItems, { autoAlpha: 0, y: 12 });
      gsap.set(line, { scaleY: 0, transformOrigin: "bottom center" });
      gsap.set(nodes, { autoAlpha: 0, scale: 0.72, transformOrigin: "50% 50%" });
      gsap.set(cards, { autoAlpha: 0, y: travel });
      ctaLayer.setAttribute("aria-hidden", "true");
      ctaLayer.inert = true;
    };

    const revealCta = () => {
      root.classList.add("experience-journey--cta");
      ctaLayer.removeAttribute("aria-hidden");
      ctaLayer.inert = false;
    };

    const hideCta = () => {
      root.classList.remove("experience-journey--cta");
      ctaLayer.setAttribute("aria-hidden", "true");
      ctaLayer.inert = true;
    };

    const playIfActive = () => {
      if (!timeline) {
        return;
      }

      if (visible && pageActive && !motionQuery.matches) {
        timeline.play();
        return;
      }

      timeline.pause();
    };

    const buildTimeline = () => {
      timeline?.kill();
      timeline = null;

      if (motionQuery.matches) {
        showStatic();
        return;
      }

      setMotionInitialState();

      const travel = mobileQuery.matches ? 10 : 14;
      const lastIndex = cards.length - 1;

      timeline = gsap.timeline({
        defaults: { ease: "power2.out" },
        paused: true,
        onComplete: () => {
          buildTimeline();
          playIfActive();
        },
      });

      if (lastIndex >= 0) {
        timeline.to(nodes[lastIndex], {
          autoAlpha: 1,
          scale: 1,
          duration: 0.38,
        });
        timeline.to(
          cards[lastIndex],
          { autoAlpha: 1, y: travel * 0.45, duration: 0.58 },
          "<0.04",
        );
      }

      timeline.to(line, {
        scaleY: 1,
        duration: 0.95,
        ease: "power2.inOut",
      });

      for (let index = lastIndex - 1; index >= 0; index -= 1) {
        timeline.to(nodes[index], {
          autoAlpha: 1,
          scale: 1,
          duration: 0.36,
        });
        timeline.to(
          cards[index],
          { autoAlpha: 1, y: -travel * 0.45, duration: 0.58 },
          "<0.05",
        );
      }

      timeline.to(cards, {
        y: 0,
        duration: 0.62,
        stagger: 0.05,
        ease: "power2.inOut",
      });

      timeline.to({}, { duration: HOLD_SECONDS });
      timeline.add(revealCta);
      timeline.to(timelineLayer, {
        opacity: 0,
        y: -10,
        duration: 0.7,
        ease: "power2.inOut",
      });
      timeline.to(
        wash,
        { autoAlpha: 1, duration: 0.8, ease: "power2.inOut" },
        "<",
      );
      timeline.to(
        ctaLayer,
        { autoAlpha: 1, y: 0, duration: 0.55, ease: "power2.out" },
        "-=0.28",
      );
      timeline.to(
        ctaItems,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
        },
        "-=0.32",
      );

      timeline.to({}, { duration: CTA_HOLD_SECONDS });
      timeline.to(ctaItems, {
        autoAlpha: 0,
        y: 8,
        duration: 0.32,
        stagger: 0.04,
        ease: "power2.inOut",
      });
      timeline.to(
        ctaLayer,
        { autoAlpha: 0, y: 8, duration: 0.4, ease: "power2.inOut" },
        "<",
      );
      timeline.to(
        wash,
        { autoAlpha: 0, duration: 0.55, ease: "power2.inOut" },
        "<",
      );
      timeline.add(hideCta);
      timeline.set(line, { scaleY: 0, transformOrigin: "bottom center" });
      timeline.set(nodes, { autoAlpha: 0, scale: 0.72 });
      timeline.set(cards, { autoAlpha: 0, y: travel });
      timeline.to(timelineLayer, {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: "power2.out",
      });
      timeline.to({}, { duration: 0.28 });
    };

    const ctx = gsap.context(() => {
      buildTimeline();
    }, root);

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        playIfActive();
      },
      { threshold: 0.18, rootMargin: "0px 0px -4% 0px" },
    );
    observer.observe(root);

    const bounds = root.getBoundingClientRect();
    visible = bounds.bottom > 0 && bounds.top < window.innerHeight * 0.92;
    playIfActive();

    const onMotionChange = () => {
      buildTimeline();
      playIfActive();
    };
    const onResize = () => {
      layoutTimelineLine(list, line, nodes);
    };
    const onVisibility = () => {
      pageActive = document.visibilityState === "visible";
      playIfActive();
    };

    motionQuery.addEventListener("change", onMotionChange);
    mobileQuery.addEventListener("change", onMotionChange);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
      mobileQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      timeline?.kill();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="experience-journey">
      <div className="experience-journey__wash" data-experience-wash aria-hidden="true" />
      <h2 className="sr-only">Experience</h2>
      <div className="experience-journey__stage">
        <div className="experience-journey__timeline" data-experience-timeline>
          <p className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-ink">
            <span className="h-4 w-0.5 rounded-full bg-accent" aria-hidden="true" />
            Experience
          </p>
          <ol
            className="experience-timeline relative mt-5 space-y-5 pl-5"
            data-experience-list
          >
            <span
              className="experience-timeline__line"
              data-experience-line
              aria-hidden="true"
            />
            {experience.map((item) => (
              <li key={item.id} className="relative">
                <span
                  className="experience-timeline__node"
                  data-experience-node
                />
                <div data-experience-card>
                  <ExperienceCard item={item} />
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="experience-journey__cta" data-experience-cta>
          <ExperienceCta />
        </div>
      </div>
    </div>
  );
}
