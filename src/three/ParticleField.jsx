import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createParticles(count) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = ['#4df6ff', '#76ff7a', '#8b5cf6'];

  for (let i = 0; i < count; i += 1) {
    const radius = 18 + Math.random() * 26;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const color = new THREE.Color(palette[i % palette.length]);

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.cos(phi) * 0.45;
    positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  return { positions, colors };
}

export default function ParticleField({ intensity = 1 }) {
  const pointsRef = useRef(null);
  const { positions, colors } = useMemo(() => createParticles(1400), []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.04 * intensity;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.09) * 0.08;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.09}
        sizeAttenuation
        depthWrite={false}
        transparent
        opacity={0.75}
        vertexColors
      />
    </points>
  );
}
