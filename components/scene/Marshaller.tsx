'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useWT } from '@/lib/store';

/**
 * Airside Apron Marshaller with Animated Day-Glow Fluorescent Guiding Wands
 * Signals the pilot during gate taxi-in and turns arms crossed when docked.
 */
export function Marshaller() {
  const activeSiteId = useWT((s) => s.activeSiteId);
  const site = useWT((s) => s.sites[activeSiteId]);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (leftArmRef.current && rightArmRef.current) {
      // Alternating marshalling wand waving
      leftArmRef.current.rotation.z = Math.sin(t * 3.5) * 0.4 + 0.6;
      rightArmRef.current.rotation.z = -Math.sin(t * 3.5) * 0.4 - 0.6;
    }
  });

  if (!site) return null;

  return (
    <group position={[-15, 0, 16.5]} rotation={[0, Math.PI, 0]} name="RampMarshaller">
      {/* Body Torso (Fluorescent Hi-Vis Orange Vest) */}
      <mesh position={[0, 1.1, 0]} castShadow>
        <boxGeometry args={[0.5, 0.7, 0.3]} />
        <meshStandardMaterial color="#ea580c" roughness={0.7} />
      </mesh>
      {/* Head with Protective Hearing Muffs */}
      <mesh position={[0, 1.65, 0]}>
        <sphereGeometry args={[0.18, 12, 12]} />
        <meshStandardMaterial color="#fcd34d" />
      </mesh>
      {/* Safety Hard Hat */}
      <mesh position={[0, 1.78, 0]}>
        <cylinderGeometry args={[0.22, 0.25, 0.15, 12]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      {/* Left Arm & Wand */}
      <group ref={leftArmRef} position={[-0.32, 1.35, 0]}>
        <mesh position={[-0.2, 0, 0]}>
          <boxGeometry args={[0.4, 0.12, 0.12]} />
          <meshStandardMaterial color="#ea580c" />
        </mesh>
        {/* Illuminated Orange Wand */}
        <mesh position={[-0.45, 0.15, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.45, 8]} />
          <meshBasicMaterial color="#f97316" />
        </mesh>
      </group>
      {/* Right Arm & Wand */}
      <group ref={rightArmRef} position={[0.32, 1.35, 0]}>
        <mesh position={[0.2, 0, 0]}>
          <boxGeometry args={[0.4, 0.12, 0.12]} />
          <meshStandardMaterial color="#ea580c" />
        </mesh>
        <mesh position={[0.45, 0.15, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.45, 8]} />
          <meshBasicMaterial color="#f97316" />
        </mesh>
      </group>
    </group>
  );
}
