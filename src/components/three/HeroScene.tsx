import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface Slab {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  crim: boolean;
}

/**
 * Original composition: five bevelled monoliths arranged as a broken colonnade.
 * Deliberately asymmetric — the tallest slab sits off-centre so the silhouette
 * reads as architecture rather than a centred object.
 */
const SLABS: Slab[] = [
  { position: [-3.1, 0.4, -1.6], rotation: [0, 0.42, 0], scale: [1.15, 5.4, 0.55], crim: false },
  { position: [-0.9, 1.1, 0.4], rotation: [0, 0.18, 0.045], scale: [0.85, 7.6, 0.5], crim: false },
  { position: [1.35, -0.3, -0.9], rotation: [0, -0.3, -0.03], scale: [1.0, 4.2, 0.6], crim: true },
  { position: [3.3, 0.6, -2.4], rotation: [0, -0.55, 0], scale: [0.7, 6.2, 0.45], crim: false },
  { position: [0.2, -1.9, 1.7], rotation: [0.35, 0.6, 0.1], scale: [1.5, 0.45, 0.9], crim: true },
];

function Slab({
  slab,
  index,
  pointer,
}: {
  slab: Slab;
  index: number;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const base = useMemo(() => new THREE.Vector3(...slab.position), [slab.position]);

  useFrame((state) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime;
    const speed = 0.25 + index * 0.06;

    // Depth-based parallax: nearer slabs travel further with the pointer.
    const depth = 1 / (1 + Math.abs(slab.position[2]) * 0.35);
    mesh.position.x = base.x + pointer.current.x * 0.55 * depth;
    mesh.position.y = base.y + pointer.current.y * 0.28 * depth + Math.sin(t * speed) * 0.05;
    mesh.rotation.y = slab.rotation[1] + pointer.current.x * 0.16 * depth;
  });

  return (
    <mesh ref={ref} position={slab.position} rotation={slab.rotation} scale={slab.scale}>
      <boxGeometry args={[1, 1, 1]} />
      {slab.crim ? (
        <meshStandardMaterial
          color="#7c1119"
          metalness={0.85}
          roughness={0.32}
          emissive="#c81e29"
          emissiveIntensity={0.14}
        />
      ) : (
        <meshStandardMaterial color="#d9d6cf" metalness={0.92} roughness={0.28} />
      )}
    </mesh>
  );
}

function Rig({ pointer }: { pointer: React.MutableRefObject<{ x: number; y: number }> }) {
  const { camera } = useThree();
  const target = useMemo(() => new THREE.Vector3(0, 0.4, 0), []);

  useFrame(() => {
    // Smooth camera parallax, damped so it never feels jittery.
    camera.position.x += (pointer.current.x * 0.9 - camera.position.x) * 0.045;
    camera.position.y += (pointer.current.y * -0.5 + 1.1 - camera.position.y) * 0.045;
    camera.lookAt(target);
  });

  return null;
}

function Scene({ quality }: { quality: 'low' | 'high' }) {
  const pointer = useRef({ x: 0, y: 0 });
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    // Scroll-driven transformation + idle drift.
    const scroll = typeof window !== 'undefined' ? window.scrollY / Math.max(window.innerHeight, 1) : 0;
    pointer.current.y = -(state.pointer.y || 0);
    pointer.current.x = state.pointer.x || 0;
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        scroll * 0.55 + state.pointer.x * 0.1,
        0.06,
      );
      group.current.position.y = -scroll * 1.4;
      group.current.scale.setScalar(1 - scroll * 0.06);
    }
  });

  return (
    <>
      <color attach="background" args={['#08080a']} />
      <fog attach="fog" args={['#08080a', 9, 22]} />

      <ambientLight intensity={0.22} />
      <directionalLight position={[-6, 8, 5]} intensity={3.2} color="#fff6ea" />
      <directionalLight position={[7, -2, -6]} intensity={1.6} color="#c81e29" />
      <pointLight position={[0, 4, 6]} intensity={9} color="#f4f1ea" distance={17} decay={2} />

      <group ref={group}>
        <Float speed={0.65} rotationIntensity={0.06} floatIntensity={0.28}>
          {SLABS.map((slab, i) => (
            <Slab key={i} slab={slab} index={i} pointer={pointer} />
          ))}
        </Float>

        {quality === 'high' && (
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.4, 0]}>
            <planeGeometry args={[46, 46]} />
            <MeshReflectorMaterial
              resolution={256}
              mixBlur={1}
              mixStrength={22}
              blur={[320, 120]}
              depthScale={0.9}
              minDepthThreshold={0.5}
              maxDepthThreshold={1.3}
              color="#0e0e11"
              metalness={0.72}
              roughness={0.9}
              mirror={0}
            />
          </mesh>
        )}
      </group>

      <Environment preset="warehouse" />
      <Rig pointer={pointer} />
    </>
  );
}

interface HeroSceneProps {
  quality: 'low' | 'high';
}

export default function HeroScene({ quality }: HeroSceneProps) {
  return (
    <Canvas
      dpr={quality === 'high' ? [1, 1.6] : [1, 1.15]}
      camera={{ position: [0, 1.1, 10.5], fov: 40 }}
      gl={{ antialias: quality === 'high', powerPreference: 'high-performance', alpha: false }}
      frameloop="always"
      style={{ position: 'absolute', inset: 0 }}
      aria-hidden="true"
    >
      <Scene quality={quality} />
    </Canvas>
  );
}
