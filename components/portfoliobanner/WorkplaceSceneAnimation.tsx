"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ShimmerImage } from "@/components/ui/ShimmerImage";
import { profile } from "@/data/profile";
import { scheduleOptimizedImageLoad } from "@/lib/load-optimized-images";
import type { WorkplaceSceneId } from "@/types";
import "./WorkplaceSceneAnimation.css";

const HOLD_SECONDS = 3.8;
const CROSSFADE_SECONDS = 0.95;

type WorkplaceSceneRootProps = {
  children: ReactNode;
};

function setSceneVisibility(
  layers: HTMLElement[],
  activeId: WorkplaceSceneId,
) {
  layers.forEach((layer) => {
    const isActive = layer.dataset.workplaceScene === activeId;
    gsap.set(layer, {
      autoAlpha: isActive ? 1 : 0,
    });
  });
}

export function WorkplaceScene({ children }: WorkplaceSceneRootProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    const cancelWarmImages = scheduleOptimizedImageLoad(root);

    const layers = gsap.utils.toArray<HTMLElement>(
      root.querySelectorAll("[data-workplace-scene]"),
    );
    const backgrounds = gsap.utils.toArray<HTMLElement>(
      root.querySelectorAll("[data-workplace-bg]"),
    );
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let timeline: gsap.core.Timeline | null = null;
    let kenBurns: gsap.core.Tween[] = [];
    let visible = true;
    let pageActive = document.visibilityState === "visible";
    const rootBounds = root.getBoundingClientRect();
    visible = rootBounds.bottom > 0 && rootBounds.top < window.innerHeight;

    const playIfActive = () => {
      if (!timeline) {
        return;
      }

      if (visible && pageActive && !motionQuery.matches) {
        timeline.play();
        kenBurns.forEach((tween) => tween.play());
        return;
      }

      timeline.pause();
      kenBurns.forEach((tween) => tween.pause());
    };

    const ctx = gsap.context(() => {
      const buildTimeline = () => {
        timeline?.kill();
        kenBurns.forEach((tween) => tween.kill());
        kenBurns = [];

        if (motionQuery.matches) {
          setSceneVisibility(layers, "office");
          gsap.set(backgrounds, { scale: 1 });
          timeline = null;
          return;
        }

        setSceneVisibility(layers, "office");

        kenBurns = backgrounds.map((background) =>
          gsap.fromTo(
            background,
            { scale: 1 },
            {
              scale: 1.045,
              duration: HOLD_SECONDS + CROSSFADE_SECONDS,
              ease: "none",
              repeat: -1,
              yoyo: true,
            },
          ),
        );

        const startCycle = () => {
          timeline?.kill();
          setSceneVisibility(layers, "office");

          timeline = gsap.timeline({
            defaults: { ease: "power2.inOut" },
            paused: true,
            onComplete: () => {
              startCycle();
              playIfActive();
            },
          });

          profile.workplaceScenes.forEach((scene, index) => {
            const nextScene =
              profile.workplaceScenes[(index + 1) % profile.workplaceScenes.length];
            const currentLayers = layers.filter(
              (layer) => layer.dataset.workplaceScene === scene.id,
            );
            const nextLayers = layers.filter(
              (layer) => layer.dataset.workplaceScene === nextScene.id,
            );

            timeline?.to({}, { duration: HOLD_SECONDS });
            timeline?.to(currentLayers, {
              autoAlpha: 0,
              duration: CROSSFADE_SECONDS,
            });
            timeline?.to(
              nextLayers,
              {
                autoAlpha: 1,
                duration: CROSSFADE_SECONDS,
              },
              "<",
            );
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

      return () => {
        motionQuery.removeEventListener("change", onMotionChange);
        timeline?.kill();
        kenBurns.forEach((tween) => tween.kill());
      };
    }, root);

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        playIfActive();
      },
      { threshold: 0.15, rootMargin: "40px 0px" },
    );
    observer.observe(root);

    const onVisibility = () => {
      pageActive = document.visibilityState === "visible";
      playIfActive();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelWarmImages();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="workplace-scene">
      {children}
    </div>
  );
}

export function WorkplaceSceneBackgrounds() {
  return (
    <>
      {profile.workplaceScenes.map((scene, index) => (
        <div
          key={scene.id}
          className="workplace-scene__bg"
          data-workplace-scene={scene.id}
          data-workplace-bg={scene.id}
          style={{ opacity: index === 0 ? 1 : 0 }}
        >
          <ShimmerImage
            src={scene.background.src}
            alt={scene.background.alt}
            fill
            sizes="100vw"
            quality={75}
            preload={index === 0}
            fetchPriority={index === 0 ? "high" : "low"}
            loading={index === 0 ? undefined : "lazy"}
            className="workplace-scene__bg-image"
            shimmerClassName="workplace-scene__bg-shimmer"
          />
        </div>
      ))}
    </>
  );
}

export function WorkplaceSceneFigures() {
  return (
    <div
      className="workplace-figure-container"
      aria-label="Sajan Gurung working from the office or remotely"
    >
      {profile.workplaceScenes.map((scene, index) => (
        <div
          key={scene.id}
          className="workplace-scene__figure"
          data-workplace-scene={scene.id}
          style={{ opacity: index === 0 ? 1 : 0 }}
        >
          <ShimmerImage
            src={scene.figure.src}
            alt={scene.figure.alt}
            fill
            sizes="(max-width: 767px) 88vw, (max-width: 1199px) 46vw, 32vw"
            quality={75}
            preload={index === 0}
            fetchPriority={index === 0 ? "high" : "low"}
            loading={index === 0 ? undefined : "lazy"}
            className="workplace-scene__figure-image"
            shimmerClassName="workplace-scene__figure-shimmer"
          />
        </div>
      ))}
    </div>
  );
}
