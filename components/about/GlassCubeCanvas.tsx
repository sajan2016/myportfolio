"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AdaptiveDpr, Billboard, Edges, Float, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  CanvasTexture,
  Group,
  LinearFilter,
  MathUtils,
  SRGBColorSpace,
} from "three";
import {
  readGlassCubeTheme,
  subscribeGlassCubeTheme,
  type GlassCubeTheme,
} from "@/components/about/glassCubeTheme";

function useGlassCubeTheme() {
  const [theme, setTheme] = useState<GlassCubeTheme>(() => readGlassCubeTheme());

  useEffect(() => {
    const sync = () => setTheme(readGlassCubeTheme());
    sync();
    return subscribeGlassCubeTheme(sync);
  }, []);

  return theme;
}

function createSymbolTexture(color: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Canvas 2D context is unavailable.");
  }

  context.clearRect(0, 0, 512, 512);
  context.fillStyle = color;
  context.font = "700 188px ui-sans-serif, system-ui, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("</>", 256, 268);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.minFilter = LinearFilter;
  texture.magFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

function GlassCubeScene({
  theme,
  pointer,
}: {
  theme: GlassCubeTheme;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<Group>(null);
  const texture = useMemo(
    () => createSymbolTexture(theme.symbol),
    [theme.symbol],
  );

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  useFrame(({ clock }) => {
    const group = groupRef.current;
    if (!group) {
      return;
    }

    group.rotation.y = MathUtils.lerp(
      group.rotation.y,
      clock.elapsedTime * 0.28 + pointer.current.x * 0.28,
      0.045,
    );
    group.rotation.x = MathUtils.lerp(
      group.rotation.x,
      0.18 + pointer.current.y * -0.12,
      0.045,
    );
    group.position.y = Math.sin(clock.elapsedTime * 0.9) * 0.05;
  });

  return (
    <>
      <ambientLight intensity={theme.ambient} />
      <directionalLight position={[2.4, 3.2, 2.6]} intensity={1.2} color={theme.keyLight} />
      <pointLight position={[-2, 1.1, 1.8]} intensity={0.85} color={theme.fillLight} distance={7} />
      <pointLight position={[1.8, 0.6, -1.4]} intensity={0.7} color={theme.rimLight} distance={6} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.05, 0]}>
        <circleGeometry args={[0.92, 32]} />
        <meshBasicMaterial
          color={theme.shadow}
          transparent
          opacity={theme.appearance === "light" ? 0.18 : 0.34}
        />
      </mesh>
      <Float speed={1.05} rotationIntensity={0.06} floatIntensity={0.28}>
        <group ref={groupRef} scale={0.78}>
          <RoundedBox args={[1.38, 1.38, 1.38]} radius={0.12} smoothness={4}>
            <meshStandardMaterial
              color={theme.glass}
              transparent
              opacity={theme.appearance === "light" ? 0.55 : 0.5}
              roughness={0.18}
              metalness={0.08}
              emissive={theme.edge}
              emissiveIntensity={theme.appearance === "light" ? 0.08 : 0.16}
            />
            <Edges color={theme.edge} threshold={15} />
          </RoundedBox>
          <mesh>
            <boxGeometry args={[1.42, 1.42, 1.42]} />
            <meshBasicMaterial
              color={theme.edgeSecondary}
              transparent
              opacity={0.16}
              wireframe
            />
          </mesh>
          <Billboard follow>
            <mesh>
              <planeGeometry args={[0.95, 0.95]} />
              <meshBasicMaterial map={texture} transparent toneMapped={false} depthTest={false} />
            </mesh>
          </Billboard>
        </group>
      </Float>
    </>
  );
}

export default function GlassCubeCanvas({ active }: { active: boolean }) {
  const theme = useGlassCubeTheme();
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
        camera={{ position: [0, 0.08, 4.15], fov: 34, near: 0.1, far: 16 }}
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
        <GlassCubeScene theme={theme} pointer={pointer} />
      </Canvas>
    </div>
  );
}
