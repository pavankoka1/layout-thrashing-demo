"use client";

import {
  ContactShadows,
  Environment,
  Html,
  OrbitControls,
  RoundedBox,
  Sparkles,
  Stars,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

const STAGES = [
  { key: "js", label: "JavaScript", color: "#6366f1", emissive: "#818cf8" },
  { key: "style", label: "Style", color: "#a855f7", emissive: "#c084fc" },
  { key: "layout", label: "Layout", color: "#f59e0b", emissive: "#fbbf24" },
  { key: "paint", label: "Paint", color: "#22c55e", emissive: "#4ade80" },
  {
    key: "composite",
    label: "Composite",
    color: "#06b6d4",
    emissive: "#22d3ee",
  },
] as const;

const RADIUS = 2.2;

function stagePositions() {
  const n = STAGES.length;
  return STAGES.map((_, i) => {
    const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
    return new THREE.Vector3(
      Math.cos(angle) * RADIUS,
      0,
      Math.sin(angle) * RADIUS
    );
  });
}

/** Thick glowing connectors between stages */
function FlowTubes({ points }: { points: THREE.Vector3[] }) {
  const segments = useMemo(() => {
    const out: [THREE.Vector3, THREE.Vector3][] = [];
    for (let i = 0; i < points.length; i++) {
      out.push([points[i], points[(i + 1) % points.length]]);
    }
    return out;
  }, [points]);

  return (
    <group>
      {segments.map(([a, b], i) => {
        const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
        const len = a.distanceTo(b);
        const dir = new THREE.Vector3().subVectors(b, a).normalize();
        const quat = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          dir
        );
        return (
          <mesh key={i} position={mid} quaternion={quat}>
            <cylinderGeometry args={[0.048, 0.048, len, 16]} />
            <meshStandardMaterial
              color="#667eea"
              emissive="#a5b4fc"
              emissiveIntensity={0.55 + 0.18 * Math.sin(i * 1.1)}
              metalness={0.55}
              roughness={0.22}
            />
          </mesh>
        );
      })}
    </group>
  );
}

/** Glowing packets traveling along each pipeline edge */
function FlowPackets({ points }: { readonly points: THREE.Vector3[] }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const perEdge = 16;
  const count = points.length * perEdge;
  const obj = useMemo(() => new THREE.Object3D(), []);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = clock.elapsedTime;
    let idx = 0;
    for (let i = 0; i < points.length; i++) {
      const a = points[i];
      const b = points[(i + 1) % points.length];
      if (!a || !b) continue;
      for (let j = 0; j < perEdge; j++) {
        const u = (j / perEdge + t * 0.11 + i * 0.06) % 1;
        obj.position.lerpVectors(a, b, u);
        obj.position.y += Math.sin(t * 3.2 + i + j * 0.45) * 0.055;
        obj.scale.setScalar(0.075 + (j % 4) * 0.014);
        obj.updateMatrix();
        mesh.setMatrixAt(idx++, obj.matrix);
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 12, 12]} />
      <meshStandardMaterial
        color="#0891b2"
        emissive="#22d3ee"
        emissiveIntensity={1.15}
        metalness={0.35}
        roughness={0.28}
      />
    </instancedMesh>
  );
}

function OrbitingSignalRing({ radius }: { readonly radius: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * 0.31;
    }
  });
  return (
    <mesh ref={ref} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
      <torusGeometry args={[radius, 0.018, 12, 80]} />
      <meshStandardMaterial
        color="#667eea"
        emissive="#818cf8"
        emissiveIntensity={0.75}
        metalness={0.4}
        roughness={0.25}
        transparent
        opacity={0.92}
      />
    </mesh>
  );
}

function PostFX() {
  return (
    <EffectComposer multisampling={4} enableNormalPass={false}>
      <Bloom
        intensity={0.42}
        luminanceThreshold={0.18}
        luminanceSmoothing={0.45}
        radius={0.55}
        mipmapBlur
      />
    </EffectComposer>
  );
}

function LayoutNode({
  position,
  color,
  emissive,
  label,
  stress,
}: {
  position: THREE.Vector3;
  color: string;
  emissive: string;
  label: string;
  stress: number;
}) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const pulse =
      stress *
      (0.18 + 0.14 * Math.sin(state.clock.elapsedTime * (4 + stress * 10)));
    group.current.scale.setScalar(1 + pulse);
  });

  return (
    <group position={position} ref={group}>
      <RoundedBox
        args={[1.25, 0.62, 0.42]}
        radius={0.1}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={0.15 + stress * 0.55}
          metalness={0.45}
          roughness={0.28}
          clearcoat={0.4}
          clearcoatRoughness={0.25}
        />
      </RoundedBox>
      <Html position={[0, -0.58, 0]} center>
        <div className="whitespace-nowrap rounded-lg border border-white/15 bg-zinc-950/95 px-2.5 py-1.5 text-[11px] font-semibold tracking-tight shadow-[0_0_20px_rgba(102,126,234,0.35)]">
          <span className="bg-gradient-to-r from-[#667eea] via-[#764ba2] to-[#4facfe] bg-clip-text text-transparent">
            {label}
          </span>
        </div>
      </Html>
    </group>
  );
}

function StaticNode({
  position,
  color,
  emissive,
  label,
}: {
  position: THREE.Vector3;
  color: string;
  emissive: string;
  label: string;
}) {
  return (
    <group position={position}>
      <RoundedBox
        args={[1.15, 0.58, 0.38]}
        radius={0.09}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={0.12}
          metalness={0.35}
          roughness={0.32}
          clearcoat={0.35}
          clearcoatRoughness={0.3}
        />
      </RoundedBox>
      <Html position={[0, -0.54, 0]} center>
        <div className="whitespace-nowrap rounded-lg border border-white/10 bg-zinc-950/90 px-2 py-1 text-[10px] font-medium text-zinc-200 shadow-md">
          <span className="bg-gradient-to-r from-[#a5b4fc] to-[#c4b5fd] bg-clip-text text-transparent">
            {label}
          </span>
        </div>
      </Html>
    </group>
  );
}

function Scene({ layoutStress }: { layoutStress: number }) {
  const pts = useMemo(() => stagePositions(), []);

  return (
    <>
      <color attach="background" args={["#04040a"]} />
      <fog attach="fog" args={["#04040a", 6, 26]} />
      <Suspense fallback={null}>
        <Environment
          files="/hdri/potsdamer_platz_1k.hdr"
          environmentIntensity={0.92}
          background={false}
        />
        <Stars
          radius={90}
          depth={55}
          count={4200}
          factor={3.8}
          saturation={0}
          fade
          speed={0.35}
        />
      </Suspense>
      <ambientLight intensity={0.32} />
      <directionalLight
        castShadow
        position={[5, 10, 6]}
        intensity={1.2}
        color="#e0e7ff"
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight
        position={[-4, 4, -5]}
        intensity={0.45}
        color="#a78bfa"
      />
      <pointLight position={[0, 3.2, 0]} intensity={0.62} color="#667eea" />
      <pointLight position={[3, 1.5, -2]} intensity={0.35} color="#4facfe" />

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.42, 0]}
        receiveShadow
      >
        <circleGeometry args={[4.2, 64]} />
        <meshStandardMaterial
          color="#0c0c14"
          metalness={0.22}
          roughness={0.78}
          emissive="#1a1530"
          emissiveIntensity={0.22}
        />
      </mesh>

      <ContactShadows
        position={[0, -0.415, 0]}
        opacity={0.55}
        scale={16}
        blur={2.8}
        far={6}
        color="#000000"
      />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.409, 0]}>
        <ringGeometry args={[RADIUS - 0.15, RADIUS + 0.15, 64]} />
        <meshBasicMaterial
          color="#667eea"
          transparent
          opacity={0.18}
          depthWrite={false}
        />
      </mesh>

      <OrbitingSignalRing radius={RADIUS + 0.28} />

      <FlowTubes points={pts} />
      <FlowPackets points={pts} />

      <Sparkles
        count={120}
        position={[0, 0.35, 0]}
        scale={6}
        size={2.4}
        speed={0.55}
        opacity={0.42}
        color="#e9d5ff"
      />

      {STAGES.map((stage, i) => {
        const p = pts[i];
        if (!p) return null;
        if (stage.key === "layout") {
          return (
            <LayoutNode
              key={stage.key}
              position={p}
              color={stage.color}
              emissive={stage.emissive}
              label={stage.label}
              stress={layoutStress}
            />
          );
        }
        return (
          <StaticNode
            key={stage.key}
            position={p}
            color={stage.color}
            emissive={stage.emissive}
            label={stage.label}
          />
        );
      })}

      <OrbitControls
        enablePan={false}
        minPolarAngle={Math.PI / 3.4}
        maxPolarAngle={Math.PI / 2.02}
        minDistance={5}
        maxDistance={9.5}
        autoRotate
        autoRotateSpeed={0.35}
      />

      <PostFX />
    </>
  );
}

export interface PipelineCycle3DProps {
  layoutStress: number;
  className?: string;
}

export function PipelineCycle3D({
  layoutStress,
  className,
}: PipelineCycle3DProps) {
  return (
    <div className={className} style={{ height: 300, width: "100%" }}>
      <Canvas
        shadows
        camera={{ position: [0, 2.55, 6.5], fov: 40 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <Scene layoutStress={layoutStress} />
      </Canvas>
    </div>
  );
}
