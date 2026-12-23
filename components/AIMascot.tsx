"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import "./AIMascot.css";

type CornerId = "top-left" | "top-right" | "bottom-left" | "bottom-right";
type MascotPhase = "hidden" | "entering" | "visible" | "exiting" | "relocating";

type CornerConfig = {
  id: CornerId;
  src: string;
  width: number;
  height: number;
  hideX: string;
  hideY: string;
};

const CORNERS: Record<CornerId, CornerConfig> = {
  "top-left": {
    id: "top-left",
    src: "/assets/ai-mascot/ai-mascot-top-left.webp",
    width: 594,
    height: 440,
    hideX: "-42%",
    hideY: "-58%",
  },
  "top-right": {
    id: "top-right",
    src: "/assets/ai-mascot/ai-mascot-top-right.webp",
    width: 608,
    height: 489,
    hideX: "42%",
    hideY: "-58%",
  },
  "bottom-left": {
    id: "bottom-left",
    src: "/assets/ai-mascot/ai-mascot-bottom-left.webp",
    width: 649,
    height: 647,
    hideX: "-46%",
    hideY: "52%",
  },
  "bottom-right": {
    id: "bottom-right",
    src: "/assets/ai-mascot/ai-mascot-bottom-right.webp",
    width: 732,
    height: 611,
    hideX: "46%",
    hideY: "52%",
  },
};

const CORNER_IDS = Object.keys(CORNERS) as CornerId[];
const TRANSITION_MS = 620;
const HOLD_MIN_MS = 4000;
const HOLD_MAX_MS = 8000;
const BLINK_MIN_MS = 2200;
const BLINK_MAX_MS = 4800;
const BLINK_DURATION_MS = 180;

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function pickNextCorner(current: CornerId): CornerId {
  const options = CORNER_IDS.filter((id) => id !== current);
  return options[Math.floor(Math.random() * options.length)] ?? "top-right";
}

export function AIMascot() {
  const [corner, setCorner] = useState<CornerId>("top-left");
  const [phase, setPhase] = useState<MascotPhase>("hidden");
  const [blinking, setBlinking] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const cornerRef = useRef<CornerId>("top-left");
  const timerRef = useRef<number | null>(null);
  const blinkTimerRef = useRef<number | null>(null);
  const blinkEndTimerRef = useRef<number | null>(null);

  const config = CORNERS[corner];

  useEffect(() => {
    cornerRef.current = corner;
  }, [corner]);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(motionQuery.matches);
    syncMotion();
    motionQuery.addEventListener("change", syncMotion);
    return () => motionQuery.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const clearTimer = () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };

    const clearBlinkTimers = () => {
      if (blinkTimerRef.current !== null) {
        window.clearTimeout(blinkTimerRef.current);
        blinkTimerRef.current = null;
      }
      if (blinkEndTimerRef.current !== null) {
        window.clearTimeout(blinkEndTimerRef.current);
        blinkEndTimerRef.current = null;
      }
    };

    const schedule = (callback: () => void, delay: number) => {
      clearTimer();
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        callback();
      }, delay);
    };

    const scheduleBlink = () => {
      if (blinkTimerRef.current !== null) {
        window.clearTimeout(blinkTimerRef.current);
      }
      blinkTimerRef.current = window.setTimeout(() => {
        blinkTimerRef.current = null;
        setBlinking(true);
        blinkEndTimerRef.current = window.setTimeout(() => {
          blinkEndTimerRef.current = null;
          setBlinking(false);
          scheduleBlink();
        }, BLINK_DURATION_MS);
      }, randomBetween(BLINK_MIN_MS, BLINK_MAX_MS));
    };

    if (reducedMotion) {
      clearTimer();
      clearBlinkTimers();
      setBlinking(false);
      setCorner("top-left");
      setPhase("visible");
      return;
    }

    if (phase === "hidden") {
      schedule(() => setPhase("entering"), 40);
      return () => {
        clearTimer();
        clearBlinkTimers();
      };
    }

    if (phase === "entering") {
      schedule(() => setPhase("visible"), TRANSITION_MS);
      return () => {
        clearTimer();
        clearBlinkTimers();
      };
    }

    if (phase === "visible") {
      scheduleBlink();
      schedule(() => setPhase("exiting"), randomBetween(HOLD_MIN_MS, HOLD_MAX_MS));
      return () => {
        clearTimer();
        clearBlinkTimers();
      };
    }

    if (phase === "exiting") {
      clearBlinkTimers();
      setBlinking(false);
      schedule(() => {
        const nextCorner = pickNextCorner(cornerRef.current);
        cornerRef.current = nextCorner;
        setCorner(nextCorner);
        setPhase("relocating");
      }, TRANSITION_MS);
      return () => {
        clearTimer();
        clearBlinkTimers();
      };
    }

    schedule(() => setPhase("entering"), 32);
    return () => {
      clearTimer();
      clearBlinkTimers();
    };
  }, [phase, reducedMotion]);

  return (
    <div
      className={[
        "ai-mascot",
        `ai-mascot--${config.id}`,
        `ai-mascot--${phase}`,
        blinking ? "ai-mascot--blinking" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        ["--ai-mascot-hide-x" as string]: config.hideX,
        ["--ai-mascot-hide-y" as string]: config.hideY,
      }}
      aria-hidden="true"
    >
      <div className="ai-mascot__body">
        {CORNER_IDS.map((id) => {
          const cornerConfig = CORNERS[id];
          const isActive = id === corner;
          return (
            <Image
              key={id}
              src={cornerConfig.src}
              alt=""
              width={cornerConfig.width}
              height={cornerConfig.height}
              sizes="(max-width: 767px) 52px, 76px"
              className={
                isActive
                  ? "ai-mascot__image ai-mascot__image--active"
                  : "ai-mascot__image"
              }
              draggable={false}
            />
          );
        })}
        <span className="ai-mascot__blink" />
      </div>
    </div>
  );
}
