"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ShimmerImage } from "@/components/ui/ShimmerImage";
import "./AboutMeJourneyAnimation.css";

type JourneyStageId = "think" | "plan" | "code" | "review";

type JourneyStage = {
  id: JourneyStageId;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: "think",
    src: "/images/think.png",
    alt: "Software engineer thinking through a technical problem",
    caption: "Think. Understand. Innovate.",
    width: 833,
    height: 1000,
  },
  {
    id: "plan",
    src: "/images/plan.png",
    alt: "Software engineer planning architecture and delivery",
    caption: "Design. Architect. Strategize.",
    width: 1159,
    height: 1000,
  },
  {
    id: "code",
    src: "/images/coding.png",
    alt: "Software engineer coding with GitHub Copilot, Claude, and Cursor",
    caption: "Build Smarter. Code with AI.",
    width: 1100,
    height: 733,
  },
  {
    id: "review",
    src: "/images/review.png",
    alt: "Software engineer reviewing and validating implementation",
    caption: "Review. Validate. Take Ownership.",
    width: 1100,
    height: 733,
  },
];

const REVIEW_CHECKS = [
  "Code quality",
  "Bug detection",
  "Security validation",
  "Performance optimization",
  "Architecture validation",
] as const;

const HOLD_SECONDS = 2.7;
const CROSSFADE_SECONDS = 0.85;

function StageGraphics({ stageId }: { stageId: JourneyStageId }) {
  if (stageId === "think") {
    return (
      <div className="about-journey__fx about-journey__fx--think" aria-hidden="true">
        <span className="about-journey__chip about-journey__float">{"</>"}</span>
        <span className="about-journey__chip about-journey__float">{`{ }`}</span>
        <span className="about-journey__chip about-journey__float">API</span>
        <span className="about-journey__node about-journey__float" />
        <span className="about-journey__node about-journey__node--sm about-journey__float" />
      </div>
    );
  }

  if (stageId === "plan") {
    return (
      <div className="about-journey__fx about-journey__fx--plan" aria-hidden="true">
        <svg className="about-journey__diagram" viewBox="0 0 180 120" fill="none">
          <path
            className="about-journey__link"
            d="M28 28 H78 V60 H132"
            pathLength="1"
          />
          <path
            className="about-journey__link"
            d="M78 60 V96 H132"
            pathLength="1"
          />
          <circle className="about-journey__diagram-node" cx="28" cy="28" r="6" />
          <circle className="about-journey__diagram-node" cx="78" cy="60" r="6" />
          <circle className="about-journey__diagram-node" cx="132" cy="60" r="6" />
          <circle className="about-journey__diagram-node" cx="132" cy="96" r="6" />
        </svg>
        <span className="about-journey__chip about-journey__float">Web</span>
        <span className="about-journey__chip about-journey__float">Auth</span>
      </div>
    );
  }

  if (stageId === "code") {
    return (
      <div className="about-journey__fx about-journey__fx--code" aria-hidden="true">
        <div className="about-journey__tools">
          <span className="about-journey__tool">GitHub Copilot</span>
          <span className="about-journey__tool">Claude</span>
          <span className="about-journey__tool">Cursor</span>
        </div>
        <div className="about-journey__editor">
          <span className="about-journey__code-line" />
          <span className="about-journey__code-line about-journey__code-line--mid" />
          <span className="about-journey__code-line about-journey__code-line--short" />
          <span className="about-journey__complete">Suggestion ready</span>
        </div>
      </div>
    );
  }

  return (
    <div className="about-journey__fx about-journey__fx--review" aria-hidden="true">
      <div className="about-journey__highlights">
        <span className="about-journey__highlight" />
        <span className="about-journey__highlight" />
        <span className="about-journey__highlight" />
      </div>
      <ul className="about-journey__checklist">
        {REVIEW_CHECKS.map((item) => (
          <li key={item} className="about-journey__check">
            <span className="about-journey__check-mark" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AboutMeJourneyAnimation() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    let preloaded = false;
    const preloadStages = () => {
      if (preloaded) {
        return;
      }
      preloaded = true;
      JOURNEY_STAGES.forEach((stage) => {
        const image = new window.Image();
        image.src = stage.src;
      });
    };

    const slides = gsap.utils.toArray<HTMLElement>(
      root.querySelectorAll("[data-journey-slide]"),
    );
    const figures = gsap.utils.toArray<HTMLElement>(
      root.querySelectorAll("[data-journey-figure]"),
    );
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");

    let timeline: gsap.core.Timeline | null = null;
    let floatTweens: gsap.core.Tween[] = [];
    let visible = true;
    let pageActive = document.visibilityState === "visible";
    const rootBounds = root.getBoundingClientRect();
    visible = rootBounds.bottom > 0 && rootBounds.top < window.innerHeight;

    const showStaticStage = () => {
      gsap.set(slides, { autoAlpha: 0, y: 0, scale: 1 });
      gsap.set(slides[0], { autoAlpha: 1 });
      gsap.set(figures, { y: 0 });
    };

    const playIfActive = () => {
      if (!timeline) {
        return;
      }

      if (visible && pageActive && !motionQuery.matches) {
        timeline.play();
        floatTweens.forEach((tween) => tween.play());
        return;
      }

      timeline.pause();
      floatTweens.forEach((tween) => tween.pause());
    };

    const ctx = gsap.context(() => {
      const buildTimeline = () => {
        timeline?.kill();
        floatTweens.forEach((tween) => tween.kill());
        floatTweens = [];

        if (motionQuery.matches) {
          showStaticStage();
          timeline = null;
          return;
        }

        const travel = mobileQuery.matches ? 6 : 10;
        const floatDistance = mobileQuery.matches ? 3 : 5;

        gsap.set(slides, { autoAlpha: 0, y: travel, scale: 0.985 });
        gsap.set(slides[0], { autoAlpha: 1, y: 0, scale: 1 });
        gsap.set(figures, { y: 0 });

        floatTweens = figures.map((figure, index) =>
          gsap.to(figure, {
            y: index % 2 === 0 ? -floatDistance : floatDistance,
            duration: 2.4,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          }),
        );

        const thinkFloats = root.querySelectorAll(
          '[data-journey-slide="think"] .about-journey__float',
        );
        const planFloats = root.querySelectorAll(
          '[data-journey-slide="plan"] .about-journey__float',
        );
        const planLinks = root.querySelectorAll(".about-journey__link");
        const planNodes = root.querySelectorAll(".about-journey__diagram-node");
        const codeTools = root.querySelectorAll(".about-journey__tool");
        const codeLines = root.querySelectorAll(".about-journey__code-line");
        const complete = root.querySelector(".about-journey__complete");
        const highlights = root.querySelectorAll(".about-journey__highlight");
        const checks = root.querySelectorAll(".about-journey__check");

        gsap.set(planLinks, { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.set(planNodes, { scale: 0.7, transformOrigin: "50% 50%" });
        gsap.set(codeLines, { scaleX: 0.18, transformOrigin: "left center" });
        gsap.set(complete, { autoAlpha: 0, y: 4 });
        gsap.set(highlights, {
          autoAlpha: 0.2,
          scaleX: 0.4,
          transformOrigin: "left center",
        });
        gsap.set(checks, { autoAlpha: 0.28, x: -6 });

        floatTweens.push(
          gsap.to(thinkFloats, {
            y: -7,
            duration: 2.1,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            stagger: 0.16,
          }),
          gsap.to(planFloats, {
            y: -6,
            duration: 2.3,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            stagger: 0.2,
          }),
        );

        const showThinkFirst = () => {
          gsap.set(slides, { autoAlpha: 0, y: travel, scale: 0.985 });
          gsap.set(slides[0], { autoAlpha: 1, y: 0, scale: 1 });
        };

        const startCycle = () => {
          timeline?.kill();
          showThinkFirst();

          timeline = gsap.timeline({
            defaults: { ease: "power2.inOut" },
            paused: true,
            onComplete: () => {
              startCycle();
              playIfActive();
            },
          });

          slides.forEach((slide, index) => {
            const nextSlide = slides[(index + 1) % slides.length];
            const stageId = slide.dataset.journeySlide as JourneyStageId;
            const stageLabel = `stage-${stageId}`;

            timeline?.addLabel(stageLabel);
            timeline?.to({}, { duration: HOLD_SECONDS }, stageLabel);

            if (stageId === "think") {
              timeline?.fromTo(
                thinkFloats,
                { autoAlpha: 0.35 },
                {
                  autoAlpha: 1,
                  duration: 0.5,
                  stagger: 0.06,
                  immediateRender: false,
                },
                stageLabel,
              );
            }

            if (stageId === "plan") {
              timeline?.to(
                planLinks,
                { strokeDashoffset: 0, duration: 1.15, stagger: 0.12 },
                stageLabel,
              );
              timeline?.to(
                planNodes,
                { scale: 1, duration: 0.45, stagger: 0.08 },
                `${stageLabel}+=0.1`,
              );
            }

            if (stageId === "code") {
              timeline?.fromTo(
                codeTools,
                { autoAlpha: 0.45, y: 4 },
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.45,
                  stagger: 0.1,
                  immediateRender: false,
                },
                stageLabel,
              );
              timeline?.to(
                codeLines,
                { scaleX: 1, duration: 0.7, stagger: 0.12 },
                `${stageLabel}+=0.1`,
              );
              timeline?.to(
                complete,
                { autoAlpha: 1, y: 0, duration: 0.4 },
                `${stageLabel}+=0.55`,
              );
            }

            if (stageId === "review") {
              timeline?.to(
                highlights,
                { autoAlpha: 1, scaleX: 1, duration: 0.45, stagger: 0.12 },
                stageLabel,
              );
              timeline?.to(
                checks,
                { autoAlpha: 1, x: 0, duration: 0.35, stagger: 0.1 },
                `${stageLabel}+=0.08`,
              );
            }

            timeline?.to(slide, {
              autoAlpha: 0,
              y: -travel * 0.45,
              scale: 0.985,
              duration: CROSSFADE_SECONDS,
            });
            timeline?.fromTo(
              nextSlide,
              { autoAlpha: 0, y: travel, scale: 0.985 },
              {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                duration: CROSSFADE_SECONDS,
                immediateRender: false,
              },
              "<",
            );

            if (stageId === "plan") {
              timeline?.set(planLinks, { strokeDashoffset: 1 });
              timeline?.set(planNodes, { scale: 0.7 });
            }

            if (stageId === "code") {
              timeline?.set(codeLines, { scaleX: 0.18 });
              timeline?.set(complete, { autoAlpha: 0, y: 4 });
            }

            if (stageId === "review") {
              timeline?.set(highlights, { autoAlpha: 0.2, scaleX: 0.4 });
              timeline?.set(checks, { autoAlpha: 0.28, x: -6 });
            }
          });
        };

        startCycle();
        playIfActive();
      };

      buildTimeline();

      const onMotionChange = () => {
        buildTimeline();
      };
      motionQuery.addEventListener("change", onMotionChange);
      mobileQuery.addEventListener("change", onMotionChange);

      return () => {
        motionQuery.removeEventListener("change", onMotionChange);
        mobileQuery.removeEventListener("change", onMotionChange);
        timeline?.kill();
        floatTweens.forEach((tween) => tween.kill());
      };
    }, root);

    const preloadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          preloadStages();
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "240px 0px" },
    );
    preloadObserver.observe(root);

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        playIfActive();
      },
      { threshold: 0.2, rootMargin: "40px 0px" },
    );
    observer.observe(root);
    if (visible) {
      preloadStages();
    }

    const onVisibility = () => {
      pageActive = document.visibilityState === "visible";
      playIfActive();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      preloadObserver.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="about-journey"
      aria-label="Software engineering journey: think, plan, AI-powered code, then manual code review."
    >
      <div className="about-journey__stage">
        {JOURNEY_STAGES.map((stage, index) => (
          <div
            key={stage.id}
            className="about-journey__slide"
            data-journey-slide={stage.id}
            style={{ opacity: index === 0 ? 1 : 0 }}
          >
            <div className="about-journey__media">
              <StageGraphics stageId={stage.id} />
              <div
                className={`about-journey__figure about-journey__figure--${stage.id}`}
                data-journey-figure={stage.id}
              >
                <ShimmerImage
                  src={stage.src}
                  alt={stage.alt}
                  fill
                  sizes="(max-width: 767px) 92vw, (max-width: 1023px) 44vw, 24vw"
                  quality={75}
                  preload={index === 0}
                  loading={index === 0 ? undefined : "lazy"}
                  className="about-journey__image"
                />
              </div>
            </div>
            <p className="about-journey__caption">{stage.caption}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
