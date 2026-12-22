"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { AdaptiveDpr } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  AdditiveBlending,
  Color,
  DoubleSide,
  Group,
  InstancedMesh,
  MathUtils,
  Mesh,
  NormalBlending,
  Object3D,
  Quaternion,
  ShaderMaterial,
  Vector3,
} from "three";
import {
  createNetworkSphereModel,
  SPHERE_RADIUS,
} from "@/components/hero/networkSphereModel";
import {
  readNetworkSphereTheme,
  subscribeNetworkSphereTheme,
  type NetworkSphereTheme,
} from "@/components/hero/networkSphereTheme";

const dummy = new Object3D();
const scratch = new Vector3();
const direction = new Vector3();
const midpoint = new Vector3();
const up = new Vector3(0, 1, 0);
const orientation = new Quaternion();

const SHELL_VERTEX = `
varying vec3 vNormal;
varying vec3 vView;
varying vec3 vWorld;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(cameraPosition - world.xyz);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

const SHELL_FRAGMENT = `
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform float uOpacity;
uniform float uTime;

varying vec3 vNormal;
varying vec3 vView;
varying vec3 vWorld;

void main() {
  float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vView))), 2.15);
  float band = 0.5 + 0.5 * sin(vWorld.y * 2.6 + uTime * 0.22);
  vec3 color = mix(uColorA, uColorB, fresnel);
  color = mix(color, uColorC, band * 0.22);
  float alpha = uOpacity * (0.16 + fresnel * 0.84);
  gl_FragColor = vec4(color, alpha);
}
`;

function useNetworkSphereTheme() {
  const [theme, setTheme] = useState<NetworkSphereTheme>(() =>
    readNetworkSphereTheme(),
  );

  useEffect(() => {
    const sync = () => setTheme(readNetworkSphereTheme());
    sync();
    return subscribeNetworkSphereTheme(sync);
  }, []);

  return theme;
}

function HolographicShell({ theme }: { theme: NetworkSphereTheme }) {
  const materialRef = useRef<ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uColorA: { value: theme.shellA.clone() },
      uColorB: { value: theme.shellB.clone() },
      uColorC: { value: theme.shellC.clone() },
      uOpacity: { value: theme.shellOpacity },
      uTime: { value: 0 },
    }),
    [theme],
  );

  useEffect(() => {
    const material = materialRef.current;
    if (!material) {
      return;
    }

    material.uniforms.uColorA.value.copy(theme.shellA);
    material.uniforms.uColorB.value.copy(theme.shellB);
    material.uniforms.uColorC.value.copy(theme.shellC);
    material.uniforms.uOpacity.value = theme.shellOpacity;
  }, [theme]);

  useFrame(({ clock }) => {
    const material = materialRef.current;
    if (!material) {
      return;
    }

    material.uniforms.uTime.value = clock.elapsedTime;
  });

  return (
    <group>
      <mesh>
        <sphereGeometry args={[SPHERE_RADIUS * 0.97, 24, 24]} />
        <meshStandardMaterial
          color={theme.shellA}
          emissive={theme.shellB}
          emissiveIntensity={theme.appearance === "dark" ? 0.38 : 0.12}
          transparent
          opacity={theme.appearance === "dark" ? 0.16 : 0.14}
          roughness={0.42}
          metalness={0.08}
          depthWrite={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[SPHERE_RADIUS * 0.985, 24, 24]} />
        <shaderMaterial
          ref={materialRef}
          transparent
          depthWrite={false}
          side={DoubleSide}
          uniforms={uniforms}
          vertexShader={SHELL_VERTEX}
          fragmentShader={SHELL_FRAGMENT}
        />
      </mesh>
    </group>
  );
}

function NetworkNodes({
  theme,
  nodes,
}: {
  theme: NetworkSphereTheme;
  nodes: Vector3[];
}) {
  const meshRef = useRef<InstancedMesh>(null);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) {
      return;
    }

    dummy.quaternion.identity();
    nodes.forEach((node, index) => {
      dummy.position.copy(node);
      dummy.scale.setScalar(index % 7 === 0 ? 1.35 : 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [nodes]);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, nodes.length]}>
      <sphereGeometry args={[0.034, 8, 8]} />
      <meshStandardMaterial
        color={theme.node}
        emissive={theme.nodeGlow}
        emissiveIntensity={theme.appearance === "dark" ? 1.55 : 0.4}
        roughness={0.28}
        metalness={0.18}
        transparent
        opacity={0.96}
      />
    </instancedMesh>
  );
}

function NetworkLines({
  theme,
  nodes,
  edges,
}: {
  theme: NetworkSphereTheme;
  nodes: Vector3[];
  edges: { start: number; end: number }[];
}) {
  const meshRef = useRef<InstancedMesh>(null);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) {
      return;
    }

    const startColor = new Color();
    edges.forEach((edge, index) => {
      const start = nodes[edge.start];
      const end = nodes[edge.end];
      direction.copy(end).sub(start);
      const length = direction.length();
      midpoint.copy(start).add(end).multiplyScalar(0.5);
      orientation.setFromUnitVectors(up, direction.normalize());

      dummy.position.copy(midpoint);
      dummy.quaternion.copy(orientation);
      dummy.scale.set(1, length, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);

      const mix = (start.y + 1) * 0.5;
      startColor.copy(theme.lineStart).lerp(theme.lineEnd, mix);
      mesh.setColorAt(index, startColor);
    });

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  }, [edges, nodes, theme.lineEnd, theme.lineStart]);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, edges.length]}>
      <cylinderGeometry args={[0.0075, 0.0075, 1, 4, 1]} />
      <meshBasicMaterial
        transparent
        opacity={theme.lineOpacity}
        depthWrite={false}
        toneMapped={false}
        blending={theme.appearance === "dark" ? AdditiveBlending : NormalBlending}
      />
    </instancedMesh>
  );
}

function TravelingParticles({
  theme,
  nodes,
  edges,
  particles,
}: {
  theme: NetworkSphereTheme;
  nodes: Vector3[];
  edges: { start: number; end: number }[];
  particles: { edgeIndex: number; speed: number; offset: number }[];
}) {
  const meshRef = useRef<InstancedMesh>(null);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) {
      return;
    }

    dummy.quaternion.identity();
    particles.forEach((particle, index) => {
      const edge = edges[particle.edgeIndex];
      const start = nodes[edge.start];
      const end = nodes[edge.end];
      const t = (clock.elapsedTime * particle.speed + particle.offset) % 1;
      scratch.copy(start).lerp(end, t);
      dummy.position.copy(scratch);
      dummy.scale.setScalar(0.85 + Math.sin(t * Math.PI) * 0.35);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, particles.length]}>
      <sphereGeometry args={[0.018, 5, 5]} />
      <meshBasicMaterial
        color={theme.particle}
        transparent
        opacity={0.95}
        toneMapped={false}
        blending={theme.appearance === "dark" ? AdditiveBlending : NormalBlending}
      />
    </instancedMesh>
  );
}

function OrbitalRings({ theme }: { theme: NetworkSphereTheme }) {
  const primaryRef = useRef<Mesh>(null);
  const secondaryRef = useRef<Mesh>(null);
  const accentRef = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (primaryRef.current) {
      primaryRef.current.rotation.z = t * 0.11;
    }
    if (secondaryRef.current) {
      secondaryRef.current.rotation.z = -t * 0.08;
    }
    if (accentRef.current) {
      accentRef.current.rotation.y = t * 0.06;
    }
  });

  const blending =
    theme.appearance === "dark" ? AdditiveBlending : NormalBlending;

  return (
    <group>
      <mesh ref={primaryRef} rotation={[1.18, 0.18, 0.12]}>
        <torusGeometry args={[SPHERE_RADIUS * 1.14, 0.0075, 6, 64]} />
        <meshBasicMaterial
          color={theme.ring}
          transparent
          opacity={theme.appearance === "dark" ? 0.72 : 0.58}
          depthWrite={false}
          toneMapped={false}
          blending={blending}
        />
      </mesh>
      <mesh ref={secondaryRef} rotation={[0.72, -0.42, 0.28]}>
        <torusGeometry args={[SPHERE_RADIUS * 1.26, 0.005, 6, 64]} />
        <meshBasicMaterial
          color={theme.ringSecondary}
          transparent
          opacity={theme.appearance === "dark" ? 0.5 : 0.42}
          depthWrite={false}
          toneMapped={false}
          blending={blending}
        />
      </mesh>
      <mesh ref={accentRef} rotation={[1.52, 0.55, -0.2]}>
        <torusGeometry args={[SPHERE_RADIUS * 1.08, 0.0038, 6, 48]} />
        <meshBasicMaterial
          color={theme.particle}
          transparent
          opacity={theme.appearance === "dark" ? 0.38 : 0.34}
          depthWrite={false}
          toneMapped={false}
          blending={blending}
        />
      </mesh>
    </group>
  );
}

function NetworkSphereScene({ theme }: { theme: NetworkSphereTheme }) {
  const groupRef = useRef<Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const model = useMemo(() => createNetworkSphereModel(), []);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) {
      return;
    }

    group.rotation.y += delta * 0.085;
    group.rotation.x = MathUtils.lerp(
      group.rotation.x,
      pointer.current.y * 0.12,
      0.045,
    );
    group.rotation.z = MathUtils.lerp(
      group.rotation.z,
      pointer.current.x * -0.06,
      0.045,
    );
    group.position.x = MathUtils.lerp(
      group.position.x,
      pointer.current.x * 0.08,
      0.04,
    );
    group.position.y = MathUtils.lerp(
      group.position.y,
      pointer.current.y * -0.05,
      0.04,
    );
  });

  return (
    <>
      <ambientLight intensity={theme.ambient} />
      <hemisphereLight
        args={[theme.lightSecondary, theme.shellA, theme.appearance === "dark" ? 0.45 : 0.7]}
      />
      <pointLight
        position={[2.4, 1.8, 2.6]}
        intensity={theme.appearance === "dark" ? 8 : 4.5}
        color={theme.lightPrimary}
        distance={9}
      />
      <pointLight
        position={[-2.2, -1.1, 2.1]}
        intensity={theme.appearance === "dark" ? 5.5 : 3.2}
        color={theme.lightSecondary}
        distance={8}
      />
      <group ref={groupRef}>
        <HolographicShell theme={theme} />
        <NetworkLines theme={theme} nodes={model.nodes} edges={model.edges} />
        <NetworkNodes theme={theme} nodes={model.nodes} />
        <TravelingParticles
          theme={theme}
          nodes={model.nodes}
          edges={model.edges}
          particles={model.particles}
        />
        <OrbitalRings theme={theme} />
      </group>
    </>
  );
}

export default function NetworkSphereCanvas({
  active = true,
  width,
  height,
}: {
  active?: boolean;
  width: number;
  height: number;
}) {
  const theme = useNetworkSphereTheme();

  return (
    <Canvas
      className="hero-globe__canvas"
      dpr={[1, 1.25]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0.04, 5.35], fov: 42, near: 0.1, far: 24 }}
      gl={{
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
        stencil: false,
        depth: true,
        premultipliedAlpha: false,
      }}
      performance={{ min: 0.5 }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
      resize={{ scroll: false, debounce: 0 }}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width,
        height,
        overflow: "visible",
        pointerEvents: "none",
        background: "transparent",
      }}
    >
      <AdaptiveDpr pixelated={false} />
      <NetworkSphereScene theme={theme} />
    </Canvas>
  );
}
