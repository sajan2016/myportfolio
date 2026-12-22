"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { GlassCubeFallback } from "@/components/about/GlassCubeFallback";
import {
  canUseLiveScene,
  subscribeSceneCapability,
} from "@/lib/sceneCapability";

const GlassCubeCanvas = dynamic(
  () => import("@/components/about/GlassCubeCanvas"),
  {
    ssr: false,
    loading: () => <GlassCubeFallback />,
  },
);

export function GlassCube3D() {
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
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          setLoaded(true);
        }
      },
      { rootMargin: "80px 0px", threshold: 0.15 },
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
    <div ref={rootRef} className="absolute inset-0" aria-hidden="true">
      {live && loaded ? (
        <GlassCubeCanvas active={pageActive && visible} />
      ) : (
        <GlassCubeFallback />
      )}
    </div>
  );
}
