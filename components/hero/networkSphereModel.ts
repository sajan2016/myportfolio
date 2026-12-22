import { Vector3 } from "three";

export const SPHERE_RADIUS = 1.52;
export const NODE_COUNT = 118;
export const PARTICLE_COUNT = 16;
export const NEIGHBOR_COUNT = 4;

export type NetworkEdge = {
  start: number;
  end: number;
};

export type NetworkParticle = {
  edgeIndex: number;
  speed: number;
  offset: number;
};

export type NetworkSphereModel = {
  nodes: Vector3[];
  edges: NetworkEdge[];
  particles: NetworkParticle[];
};

function fibonacciSphere(count: number, radius: number) {
  const points: Vector3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let index = 0; index < count; index += 1) {
    const y = 1 - (index / (count - 1)) * 2;
    const radial = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * index;
    points.push(
      new Vector3(Math.cos(theta) * radial, y, Math.sin(theta) * radial).multiplyScalar(
        radius,
      ),
    );
  }

  return points;
}

function buildEdges(nodes: Vector3[]) {
  const edges: NetworkEdge[] = [];
  const seen = new Set<string>();

  nodes.forEach((node, index) => {
    const nearest = nodes
      .map((candidate, candidateIndex) => ({
        candidateIndex,
        distance: node.distanceToSquared(candidate),
      }))
      .filter((entry) => entry.candidateIndex !== index)
      .sort((left, right) => left.distance - right.distance)
      .slice(0, NEIGHBOR_COUNT);

    nearest.forEach(({ candidateIndex }) => {
      const start = Math.min(index, candidateIndex);
      const end = Math.max(index, candidateIndex);
      const key = `${start}:${end}`;
      if (seen.has(key)) {
        return;
      }
      seen.add(key);
      edges.push({ start, end });
    });
  });

  return edges;
}

function pickParticleEdges(edgeCount: number, count: number) {
  const particles: NetworkParticle[] = [];
  const stride = Math.max(1, Math.floor(edgeCount / count));

  for (let index = 0; index < count; index += 1) {
    particles.push({
      edgeIndex: (index * stride + 7) % edgeCount,
      speed: 0.12 + (index % 5) * 0.025,
      offset: (index * 0.17) % 1,
    });
  }

  return particles;
}

export function createNetworkSphereModel(): NetworkSphereModel {
  const nodes = fibonacciSphere(NODE_COUNT, SPHERE_RADIUS);
  const edges = buildEdges(nodes);

  return {
    nodes,
    edges,
    particles: pickParticleEdges(edges.length, PARTICLE_COUNT),
  };
}
