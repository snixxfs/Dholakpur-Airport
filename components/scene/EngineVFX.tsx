'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useWT } from '@/lib/store';

/**
 * Aircraft Aerodynamic VFX: Auxiliary Power Unit (APU) tail exhaust heat distortion
 * and high-humidity touchdown wingtip vortex condensation streamers.
 */
export function EngineVFX() {
  const activeSiteId = useWT((s) => s.activeSiteId);
  const site = useWT((s) => s.sites[activeSiteId]);
  const vfxRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!vfxRef.current) return;
    const t = state.clock.getElapsedTime();
    vfxRef.current.children.forEach((child, idx) => {
      child.scale.setScalar(1.0 + Math.sin(t * 8 + idx) * 0.15);
    });
  });

  if (!site) return null;

  return (
    <group ref={vfxRef} name="AircraftEngineVFX">
      {/* APU Heat Distortion Spheres at Tail Cones of Docked Aircraft */}
      {site.gates.map((g) => {
        if (!g.flightId) return null;
        const gx = -45 + g.idx * 30;

        return (
          <group key={g.idx} position={[gx, 4.6, 12]}>
            <mesh>
              <sphereGeometry args={[0.9, 12, 12]} />
              <meshBasicMaterial color="#fdba74" transparent opacity={0.18} />
            </mesh>
            <mesh position={[0, 0, -1.2]}>
              <sphereGeometry args={[1.3, 12, 12]} />
              <meshBasicMaterial color="#fed7aa" transparent opacity={0.1} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
