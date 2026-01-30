'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  OrbitControls, 
  Float, 
  Environment,
  Sphere,
  Line,
  Html
} from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

const CyberCube = () => {
    const groupRef = useRef<THREE.Group>(null!);
    
    useFrame((state, delta) => {
      if (groupRef.current) {
          groupRef.current.rotation.y += delta * 0.1;
          groupRef.current.rotation.x += delta * 0.05;
      }
    });
  
    return (
      <group ref={groupRef}>
          {/* Main Core Cube */}
         <mesh>
             <boxGeometry args={[2.5, 2.5, 2.5]} />
             <meshPhysicalMaterial 
                color="#111"
                roughness={0.1}
                metalness={0.9}
                clearcoat={1}
                clearcoatRoughness={0.1}
                transparent
                opacity={0.9}
                transmission={0.2}
             />
         </mesh>
         
         {/* Wireframe edges for cyber look */}
         <lineSegments>
            <edgesGeometry args={[new THREE.BoxGeometry(2.52, 2.52, 2.52)]} />
            <lineBasicMaterial color="#3b82f6" transparent opacity={0.3} />
         </lineSegments>

         {/* Inner glowing core */}
         <mesh>
             <boxGeometry args={[1, 1, 1]} />
             <meshBasicMaterial color="#3b82f6" />
         </mesh>
         <pointLight color="#3b82f6" intensity={2} distance={5} />

         {/* Floating sub-cubes */}
         <FloatingSubCubes />
      </group>
    );
};

const FloatingSubCubes = () => {
    const cubes = useMemo(() => {
        return new Array(8).fill(0).map(() => ({
            pos: [
                (Math.random() - 0.5) * 5,
                (Math.random() - 0.5) * 5,
                (Math.random() - 0.5) * 5
            ] as [number, number, number],
            scale: Math.random() * 0.5 + 0.2
        }));
    }, []);

    return (
        <group>
            {cubes.map((cube, i) => (
                <Float key={i} speed={2} rotationIntensity={2} floatIntensity={2}>
                    <mesh position={cube.pos}>
                        <boxGeometry args={[cube.scale, cube.scale, cube.scale]} />
                        <meshStandardMaterial color="#60a5fa" wireframe />
                    </mesh>
                </Float>
            ))}
        </group>
    )
}

export const SignatureInteraction = () => {
  return (
    <section className="py-20 md:py-40 relative overflow-hidden bg-black isolate">
       {/* Ambient Bacgkround Glow */}
       <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-16">
        
        {/* Content Side */}
        <div className="space-y-10 z-10">
           <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
           >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-900/40 bg-blue-950/20 text-blue-300 text-[10px] uppercase tracking-wider font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                  Neural Architecture
              </div>

              <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]">
                Global <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
                    Intelligence.
                </span>
              </h2>
              
              <p className="text-zinc-400 text-lg leading-relaxed max-w-md">
                Connecting decentralized nodes into a singular, cohesive consciousness. Experience the latency-free future of distributed interactions.
              </p>
           </motion.div>

           <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
               <div>
                   <div className="text-3xl font-bold text-white mb-1">99.9%</div>
                   <div className="text-xs text-zinc-500 uppercase tracking-widest">Uptime</div>
               </div>
               <div>
                   <div className="text-3xl font-bold text-white mb-1">50ms</div>
                   <div className="text-xs text-zinc-500 uppercase tracking-widest">Latency</div>
               </div>
           </div>
        </div>

        {/* 3D Visualization */}
        <div className="h-[500px] md:h-[600px] w-full cursor-move relative bg-gradient-to-br from-zinc-900/20 to-transparent rounded-2xl border border-white/5">
           <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]}>
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1.5} color="#4f46e5" />
              <pointLight position={[-10, -10, -10]} intensity={1} color="#3b82f6" />
              
              <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                  <CyberCube />
              </Float>
              
              <Environment preset="city" />
              <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
           </Canvas>
           
           <div className="absolute bottom-6 w-full text-center pointer-events-none">
                <p className="text-[10px] text-white/30 tracking-[0.4em] uppercase">Interactive Model</p>
           </div>
        </div>

      </div>
    </section>
  );
};

