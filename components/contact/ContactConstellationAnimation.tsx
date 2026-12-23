"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ShimmerImage } from "@/components/ui/ShimmerImage";
import "./ContactConstellationAnimation.css";

type ContactSceneId =
  | "constellation"
  | "contact1"
  | "contact2"
  | "contact3"
  | "contact4";

type ContactScene = {
  id: ContactSceneId;
  src: string;
};

const CONTACT_SCENES: ContactScene[] = [
  { id: "constellation", src: "/images/contact-constellation.webp" },
  { id: "contact1", src: "/images/contact1.webp" },
  { id: "contact2", src: "/images/contact2.webp" },
  { id: "contact3", src: "/images/contact3.webp" },
  { id: "contact4", src: "/images/contact4.webp" },
];

const HOLD_SECONDS = 3.6;
const CROSSFADE_SECONDS = 0.9;
const KEN_BURNS_DRIFT = [
  { x: 8, y: -4 },
  { x: -6, y: 5 },
  { x: 7, y: 4 },
  { x: -8, y: -3 },
  { x: 5, y: 6 },
] as const;

function setSceneVisibility(layers: HTMLElement[], activeId: ContactSceneId) {
  layers.forEach((layer) => {
    const isActive = layer.dataset.contactScene === activeId;
    gsap.set(layer, {
      autoAlpha: isActive ? 1 : 0,
    });
  });
}

export function ContactConstellationAnimation() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    let preloaded = false;
    const preloadScenes = () => {
      if (preloaded) {
        return;
      }
      preloaded = true;
      CONTACT_SCENES.forEach((scene) => {
        const image = new window.Image();
        image.src = scene.src;
      });
    };

    const layers = gsap.utils.toArray<HTMLElement>(
      root.querySelectorAll("[data-contact-scene]"),
    );
    const images = gsap.utils.toArray<HTMLElement>(
      root.querySelectorAll("[data-contact-image]"),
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
          setSceneVisibility(layers, "constellation");
          gsap.set(images, { scale: 1, x: 0, y: 0 });
          timeline = null;
          return;
        }

        setSceneVisibility(layers, "constellation");
        gsap.set(images, { scale: 1, x: 0, y: 0 });

        kenBurns = images.map((image, index) => {
          const drift = KEN_BURNS_DRIFT[index] ?? KEN_BURNS_DRIFT[0];

          return gsap.fromTo(
            image,
            { scale: 1, x: 0, y: 0 },
            {
              scale: 1.05,
              x: drift.x,
              y: drift.y,
              duration: HOLD_SECONDS + CROSSFADE_SECONDS,
              ease: "none",
              repeat: -1,
              yoyo: true,
            },
          );
        });

        const startCycle = () => {
          timeline?.kill();
          setSceneVisibility(layers, "constellation");

          timeline = gsap.timeline({
            defaults: { ease: "power2.inOut" },
            paused: true,
            onComplete: () => {
              startCycle();
              playIfActive();
            },
          });

          CONTACT_SCENES.forEach((scene, index) => {
            const nextScene = CONTACT_SCENES[(index + 1) % CONTACT_SCENES.length];
            const currentLayers = layers.filter(
              (layer) => layer.dataset.contactScene === scene.id,
            );
            const nextLayers = layers.filter(
              (layer) => layer.dataset.contactScene === nextScene.id,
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

    const preloadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          preloadScenes();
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
      { threshold: 0.15, rootMargin: "40px 0px" },
    );
    observer.observe(root);
    if (visible) {
      preloadScenes();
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
    <div ref={rootRef} className="contact-constellation" aria-hidden="true">
      {CONTACT_SCENES.map((scene, index) => (
        <div
          key={scene.id}
          className="contact-constellation__layer"
          data-contact-scene={scene.id}
          style={{ opacity: index === 0 ? 1 : 0 }}
        >
          <ShimmerImage
            src={scene.src}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            quality={75}
            preload={index === 0}
            fetchPriority={index === 0 ? "high" : "low"}
            loading={index === 0 ? undefined : "lazy"}
            className="contact-constellation__image"
            shimmerClassName="contact-constellation__shimmer"
            data-contact-image={scene.id}
          />
        </div>
      ))}
    </div>
  );
}
