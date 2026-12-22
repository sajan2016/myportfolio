"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { SkillsConstellationFallback } from "@/components/skills/SkillsConstellationFallback";
import {
  canUseLiveScene,
  subscribeSceneCapability,
} from "@/lib/sceneCapability";

const CONSTELLATION_SKILLS = [
  "React",
  "Node.js",
  "TypeScript",
  "Next.js",
  "React Native",
  "AWS",
  "MongoDB",
  "Docker",
  "AI / LLM",
  "RAG",
  "MCP",
] as const;

const SkillsConstellationCanvas = dynamic(
  () => import("@/components/skills/SkillsConstellationCanvas"),
  {
    ssr: false,
    loading: () => <SkillsConstellationFallback />,
  },
);

export function SkillsConstellation3D() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [pageActive, setPageActive] = useState(true);

  useEffect(() => {
    const sync = () => setLive(canUseLiveScene());
    sync();
    return subscribeSceneCapability(sync);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isVisible = entry.isIntersecting;
        setVisible(isVisible);
        node.toggleAttribute("data-paused", !isVisible);
        if (isVisible) {
          setLoaded(true);
        }
      },
      { rootMargin: "80px 0px", threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      setPageActive(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  return (
    <div
      ref={rootRef}
      className="skills-constellation"
      role="img"
      aria-label="Technology constellation featuring React, Node.js, TypeScript, Next.js, React Native, AWS, MongoDB, Docker, AI and LLM, RAG, and MCP"
    >
      {live && loaded ? (
        <SkillsConstellationCanvas active={pageActive && visible} />
      ) : (
        <SkillsConstellationFallback />
      )}
      <ul className="skills-constellation__orbit">
        {CONSTELLATION_SKILLS.map((skill, index) => (
          <li
            key={skill}
            style={{
              ["--orbit-angle" as string]: `${(index / CONSTELLATION_SKILLS.length) * 360}deg`,
            }}
          >
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
