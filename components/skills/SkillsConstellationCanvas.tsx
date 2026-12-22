"use client";

import { useEffect, useRef, useState } from "react";
import { AdaptiveDpr } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Group, MathUtils } from "three";
import {
  readSkillsConstellationTheme,
  subscribeSkillsConstellationTheme,
  type SkillsConstellationTheme,
} from "@/components/skills/skillsConstellationTheme";

function useSkillsConstellationTheme() {
  const [theme, setTheme] = useState<SkillsConstellationTheme>(() =>
    readSkillsConstellationTheme(),
  );

  useEffect(() => {
    const sync = () => setTheme(readSkillsConstellationTheme());
    sync();
    return subscribeSkillsConstellationTheme(sync);
  }, []);

  return theme;
}

function CoreScene({
  theme,
  pointer,
}: {
  theme: SkillsConstellationTheme;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<Group>(null);

  useFrame(({ clock }) => {
    const group = groupRef.current;
    if (!group) {
      return;
    }
    group.rotation.y = MathUtils.lerp(
      group.rotation.y,
      clock.elapsedTime * 0.22 + pointer.current.x * 0.2,
      0.05,
    );
    group.rotation.x = MathUtils.lerp(
      group.rotation.x,
      0.35 + pointer.current.y * -0.12,
      0.05,
    );
  });

  return (
    <>
      <ambientLight intensity={theme.ambient} />
      <pointLight position={[1.4, 1.2, 2]} intensity={1.15} color={theme.coreGlow} />
      <group ref={groupRef}>
        <mesh>
          <icosahedronGeometry args={[0.58, 0]} />
          <meshStandardMaterial
            color={theme.core}
            emissive={theme.coreGlow}
            emissiveIntensity={theme.appearance === "dark" ? 0.5 : 0.16}
            roughness={0.26}
            metalness={0.28}
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.7, 0]} />
          <meshBasicMaterial
            color={theme.line}
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>
      </group>
    </>
  );
}

export default function SkillsConstellationCanvas({
  active,
}: {
  active: boolean;
}) {
  const theme = useSkillsConstellationTheme();
  const pointer = useRef({ x: 0, y: 0 });
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) {
      return;
    }

    const onPointerMove = (event: PointerEvent) => {
      const bounds = node.getBoundingClientRect();
      pointer.current.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      pointer.current.y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
    };
    const onPointerLeave = () => {
      pointer.current.x = 0;
      pointer.current.y = 0;
    };

    node.addEventListener("pointermove", onPointerMove, { passive: true });
    node.addEventListener("pointerleave", onPointerLeave);
    return () => {
      node.removeEventListener("pointermove", onPointerMove);
      node.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <Canvas
        dpr={[1, 1.25]}
        frameloop={active ? "always" : "never"}
        camera={{ position: [0, 0, 3.1], fov: 36, near: 0.1, far: 12 }}
        gl={{
          alpha: true,
          antialias: false,
          powerPreference: "high-performance",
          stencil: false,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
        style={{ background: "transparent" }}
      >
        <AdaptiveDpr pixelated={false} />
        <CoreScene theme={theme} pointer={pointer} />
      </Canvas>
    </div>
  );
}
