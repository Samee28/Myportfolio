import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function RotatingGrid() {
  const groupRef = useRef(null);

  const lines = useMemo(() => {
    const nodes = [];
    const count = 46;
    for (let i = 0; i < count; i += 1) {
      nodes.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 18,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 12,
        ),
      );
    }

    const segments = [];
    nodes.forEach((node, index) => {
      const next = nodes[(index + 7) % nodes.length];
      segments.push(node, next);
    });

    return new THREE.BufferGeometry().setFromPoints(segments);
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.z += delta * 0.02;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.12) * 0.28;
  });

  return (
    <group ref={groupRef}>
      <gridHelper args={[42, 42, '#143760', '#0d1a2d']} position={[0, -6, 0]} />
      <lineSegments geometry={lines}>
        <lineBasicMaterial color="#4df6ff" transparent opacity={0.18} />
      </lineSegments>
    </group>
  );
}
