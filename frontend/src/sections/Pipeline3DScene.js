import { useRef, useMemo, createElement as h } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line } from "@react-three/drei";
import * as THREE from "three";

// Using React.createElement for all Three.js intrinsics so that
// the visual-edits babel plugin doesn't inject x-line-number / x-source-file
// attributes onto r3f host elements (which would crash R3F).

const NODES = [
  [-5.0, 1.2, 0.0],
  [-3.0, -0.6, 0.4],
  [-1.0, 1.0, -0.3],
  [1.0, -0.8, 0.5],
  [3.0, 0.7, -0.2],
  [5.0, -0.4, 0.0],
];

function PipelineNode({ position, active, idx }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.position.y = position[1] + Math.sin(t * 0.6 + idx) * 0.06;
    const targetScale = active ? 1.6 : 0.85;
    ref.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
    if (ref.current.material) {
      ref.current.material.emissiveIntensity = THREE.MathUtils.lerp(
        ref.current.material.emissiveIntensity || 0,
        active ? 1.4 : 0.15,
        0.08
      );
    }
  });
  return h(
    "mesh",
    { ref, position },
    h("sphereGeometry", { args: [0.22, 32, 32] }),
    h("meshStandardMaterial", {
      color: "#ffffff",
      emissive: "#ffffff",
      emissiveIntensity: 0.2,
      metalness: 0.2,
      roughness: 0.4,
    })
  );
}

function ConnectingLines({ progress }) {
  const points = useMemo(() => NODES.map((n) => new THREE.Vector3(...n)), []);
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.4), [points]);
  const all = useMemo(() => curve.getPoints(120), [curve]);
  const visibleCount = Math.max(2, Math.floor(all.length * progress));
  const visible = all.slice(0, visibleCount);
  const remaining = all.slice(Math.max(0, visibleCount - 1));

  return h(
    "group",
    null,
    visible.length > 1 && h(Line, { points: visible, color: "#ffffff", lineWidth: 1.4, transparent: true, opacity: 0.85 }),
    remaining.length > 1 && h(Line, { points: remaining, color: "#ffffff", lineWidth: 1, transparent: true, opacity: 0.08 })
  );
}

function FloatingShape({ position, type = "box", size = 1, speed = 0.2 }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.x = t * speed * 0.4;
    ref.current.rotation.y = t * speed * 0.6;
  });
  let geo;
  if (type === "box") geo = h("boxGeometry", { args: [size, size, size] });
  else if (type === "tetra") geo = h("tetrahedronGeometry", { args: [size, 0] });
  else if (type === "torus") geo = h("torusGeometry", { args: [size, size * 0.18, 16, 64] });
  else geo = h("icosahedronGeometry", { args: [size, 0] });

  return h(
    Float,
    { speed: 1.2, rotationIntensity: 0.4, floatIntensity: 0.6 },
    h(
      "mesh",
      { ref, position },
      geo,
      h("meshStandardMaterial", {
        color: "#0a0a0a",
        emissive: "#1a1a1a",
        emissiveIntensity: 0.4,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      })
    )
  );
}

function CameraDolly({ progress }) {
  useFrame((state) => {
    const z = THREE.MathUtils.lerp(8.5, 6.4, progress);
    const x = THREE.MathUtils.lerp(-2.6, 2.6, progress);
    state.camera.position.x += (x - state.camera.position.x) * 0.05;
    state.camera.position.z += (z - state.camera.position.z) * 0.05;
    state.camera.lookAt(THREE.MathUtils.lerp(-2.5, 2.5, progress), 0, 0);
  });
  return null;
}

export default function Scene({ progress, activeIdx }) {
  return h(
    "group",
    null,
    h("ambientLight", { intensity: 0.25 }),
    h("directionalLight", { position: [5, 6, 5], intensity: 0.6 }),
    h("pointLight", { position: [0, 0, 4], intensity: 0.6, color: "#ffffff" }),

    h(FloatingShape, { position: [-6, 3.5, -4], type: "tetra", size: 1.4, speed: 0.15 }),
    h(FloatingShape, { position: [6, -3.5, -4], type: "torus", size: 1.1, speed: 0.18 }),
    h(FloatingShape, { position: [-4, -3, -5], type: "ico", size: 1.2, speed: 0.12 }),
    h(FloatingShape, { position: [5, 3, -5], type: "box", size: 1, speed: 0.2 }),
    h(FloatingShape, { position: [0, 4, -6], type: "ico", size: 0.8, speed: 0.1 }),
    h(FloatingShape, { position: [0, -4, -6], type: "tetra", size: 0.9, speed: 0.16 }),

    h(ConnectingLines, { progress }),
    NODES.map((p, i) =>
      h(PipelineNode, { key: i, position: p, idx: i, active: i <= activeIdx })
    ),

    h(CameraDolly, { progress }),
    h("gridHelper", { args: [40, 40, "#1a1a1a", "#0e0e0e"], position: [0, -3.5, 0] })
  );
}

export function Pipeline3DCanvas({ progress, active }) {
  return h(
    Canvas,
    {
      camera: { position: [0, 0, 8], fov: 50 },
      dpr: [1, 1.6],
      gl: { antialias: true, alpha: true },
      style: { background: "transparent" },
    },
    h(Scene, { progress, activeIdx: active })
  );
}
