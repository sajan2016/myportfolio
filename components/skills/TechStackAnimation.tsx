"use client";

import { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { ShimmerImage } from "@/components/ui/ShimmerImage";
import { loadOptimizedImages } from "@/lib/load-optimized-images";
import aiengineeringImage from "@/public/images/aiengineering.webp";
import aitoolImage from "@/public/images/aitool.webp";
import backendImage from "@/public/images/backend.webp";
import frontendImage from "@/public/images/frontend.webp";
import "./TechStackAnimation.css";

type TechStackScene = {
  id: "frontend" | "backend" | "ai-tools" | "ai-engineering";
  src: StaticImageData;
  alt: string;
};

const TECH_STACK_SCENES: TechStackScene[] = [
  {
    id: "frontend",
    src: frontendImage,
    alt: "Frontend illustration featuring React, React Native, Next.js, and Schema-Driven Forms",
  },
  {
    id: "backend",
    src: backendImage,
    alt: "Backend illustration featuring Python, Node.js, Vert.x, MySQL, and MongoDB",
  },
  {
    id: "ai-tools",
    src: aitoolImage,
    alt: "AI Tools illustration featuring Cursor, GitHub Copilot, and Claude",
  },
  {
    id: "ai-engineering",
    src: aiengineeringImage,
    alt: "AI Engineering illustration featuring RAG, MCP Integration, AI Agents, and continuous learning",
  },
];

const HOLD_MS = 3500;
const TRANSITION_MS = 800;
const SCENE_COUNT = TECH_STACK_SCENES.length;

type SceneState = "idle" | "current" | "leaving" | "entering";

function getSceneState(
  index: number,
  activeIndex: number,
  incomingIndex: number | null,
): SceneState {
  if (incomingIndex === null) {
    return index === activeIndex ? "current" : "idle";
  }

  if (index === incomingIndex) {
    return "entering";
  }

  if (index === activeIndex) {
    return "leaving";
  }

  return "idle";
}

export function TechStackAnimation() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [incomingIndex, setIncomingIndex] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageActive, setPageActive] = useState(true);

  const currentIndex = reducedMotion ? 0 : activeIndex;
  const nextIncomingIndex = reducedMotion ? null : incomingIndex;
  const announcedIndex = nextIncomingIndex ?? currentIndex;
  const canAnimate = !reducedMotion && visible && pageActive;

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(motionQuery.matches);
    syncMotion();
    motionQuery.addEventListener("change", syncMotion);
    return () => motionQuery.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      { rootMargin: "80px 0px", threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || !visible) {
      return;
    }

    loadOptimizedImages(node);
  }, [visible, announcedIndex]);

  useEffect(() => {
    const onVisibility = () => {
      setPageActive(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!canAnimate || nextIncomingIndex !== null) {
      return;
    }

    const holdTimer = window.setTimeout(() => {
      setIncomingIndex((currentIndex + 1) % SCENE_COUNT);
    }, HOLD_MS);

    return () => window.clearTimeout(holdTimer);
  }, [canAnimate, currentIndex, nextIncomingIndex]);

  useEffect(() => {
    if (nextIncomingIndex === null) {
      return;
    }

    const transitionTimer = window.setTimeout(() => {
      setActiveIndex(nextIncomingIndex);
      setIncomingIndex(null);
    }, TRANSITION_MS);

    return () => window.clearTimeout(transitionTimer);
  }, [nextIncomingIndex]);

  return (
    <div
      ref={rootRef}
      className="tech-stack-animation"
      role="img"
      aria-label={TECH_STACK_SCENES[announcedIndex].alt}
    >
      <div className="tech-stack-animation__stage">
        {TECH_STACK_SCENES.map((scene, index) => {
          const state = getSceneState(index, currentIndex, nextIncomingIndex);

          return (
            <div
              key={scene.id}
              className="tech-stack-animation__slide"
              data-state={state}
              aria-hidden={state === "idle"}
            >
              <ShimmerImage
                src={scene.src}
                alt={scene.alt}
                fill
                sizes="(max-width: 767px) 92vw, (max-width: 1023px) 44vw, 32vw"
                quality={75}
                loading="lazy"
                className="tech-stack-animation__image"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
