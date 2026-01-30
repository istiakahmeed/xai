
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ParticleField = ({ scrollProgress }: { scrollProgress: number }) => {
  const ref = useRef<THREE.Points>(null!);
  const count = 3000;

  const [positions, gridPositions] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const grid = new Float32Array(count * 3);
    const gridSize = 14;
    const spacing = 0.5;

    for (let i = 0; i < count; i++) {
      // Random cloud positions
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;

      // Grid positions
      const x = (i % gridSize) - gridSize / 2;
      const y = (Math.floor(i / gridSize) % gridSize) - gridSize / 2;
      const z = (Math.floor(i / (gridSize * gridSize)) % gridSize) - gridSize / 2;
      
      grid[i * 3] = x * spacing;
      grid[i * 3 + 1] = y * spacing;
      grid[i * 3 + 2] = z * spacing;
    }
    return [pos, grid];
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Morph between random and grid based on scrollProgress
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const targetX = THREE.MathUtils.lerp(positions[i3], gridPositions[i3], scrollProgress);
      const targetY = THREE.MathUtils.lerp(positions[i3 + 1], gridPositions[i3 + 1], scrollProgress);
      const targetZ = THREE.MathUtils.lerp(positions[i3 + 2], gridPositions[i3 + 2], scrollProgress);

      ref.current.geometry.attributes.position.array[i3] += (targetX - ref.current.geometry.attributes.position.array[i3]) * 0.1;
      ref.current.geometry.attributes.position.array[i3 + 1] += (targetY - ref.current.geometry.attributes.position.array[i3 + 1]) * 0.1;
      ref.current.geometry.attributes.position.array[i3 + 2] += (targetZ - ref.current.geometry.attributes.position.array[i3 + 2]) * 0.1;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
    
    // Slow rotation
    ref.current.rotation.y = t * 0.05 + scrollProgress * 2;
    ref.current.rotation.x = t * 0.02;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#ffffff"
          size={0.035}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
};

export const ThreeHero = ({ scrollProgress }: { scrollProgress: number }) => {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <color attach="background" args={['#050505']} />
        <ambientLight intensity={0.5} />
        <ParticleField scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
};
