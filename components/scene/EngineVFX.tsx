'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useWT } from '@/lib/store';
import { simEngine } from '@/lib/sim/engine';

/**
 * Aerodynamic Aircraft VFX:
 * 1. Touchdown tire friction rubber smoke burst (130 kts runway contact)
 * 2. Reverse thrust high-pressure reverse air wash
 * 3. Takeoff full-power turbofan exhaust reheat & condensation trails
 * 4. Docked Auxiliary Power Unit (APU) tailcone heat distortion
 */

const SMOKE_COUNT = 36;
const EXHAUST_COUNT = 24;

export function EngineVFX() {
  const activeSiteId = useWT((s) => s.activeSiteId);
  const site = useWT((s) => s.sites[activeSiteId]);

  const smokeRef = useRef<THREE.InstancedMesh>(null);
  const exhaustRef = useRef<THREE.InstancedMesh>(null);
  const apuRef = useRef<THREE.Group>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Internal particle state buffers
  const smokeParticles = useMemo(() => {
    return Array.from({ length: SMOKE_COUNT }, (_, i) => ({
      age: Math.random() * 2.5,
      lifetime: 2.2 + Math.random() * 0.8,
      speed: 6.0 + Math.random() * 8.0,
      baseScale: 1.0 + Math.random() * 1.4,
      offset: (i % 2 === 0 ? -3.8 : 3.8) + (Math.random() - 0.5) * 1.2,
      driftX: -2.0 - Math.random() * 4.0,
      driftY: 0.2 + Math.random() * 0.6,
    }));
  }, []);

  const exhaustParticles = useMemo(() => {
    return Array.from({ length: EXHAUST_COUNT }, (_, i) => ({
      age: Math.random() * 1.2,
      lifetime: 0.9 + Math.random() * 0.5,
      side: i % 2 === 0 ? -1 : 1,
      wingOffset: (i % 2 === 0 ? -6.5 : 6.5) + (Math.random() - 0.5) * 0.8,
    }));
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // 1. APU Heat distortion shimmer
    if (apuRef.current) {
      apuRef.current.children.forEach((child, idx) => {
        child.scale.setScalar(1.0 + Math.sin(t * 8 + idx) * 0.15);
      });
    }

    // 2. Touchdown Rubber Tire Smoke System
    if (smokeRef.current) {
      // Find landing aircraft in touchdown roll
      const landingAc = simEngine.aircraft.find(
        (a) => a.phase === 'touchdown_roll' && a.phaseTimer < 4.0
      );

      if (landingAc) {
        smokeRef.current.visible = true;
        const forwardX = Math.sin(landingAc.heading);
        const forwardZ = Math.cos(landingAc.heading);
        const rightX = Math.cos(landingAc.heading);
        const rightZ = -Math.sin(landingAc.heading);

        for (let i = 0; i < SMOKE_COUNT; i++) {
          const p = smokeParticles[i];
          p.age += delta;
          if (p.age >= p.lifetime) {
            p.age = 0;
          }

          const progress = p.age / p.lifetime;
          // Smoke starts under main gear and billows backward & upward
          const sideOffset = p.offset;
          const backwardDist = progress * p.speed * 4.5;
          const height = 0.35 + progress * 2.8 * p.driftY;

          const px = landingAc.pos.x - forwardX * backwardDist + rightX * sideOffset;
          const py = height;
          const pz = landingAc.pos.z - forwardZ * backwardDist + rightZ * sideOffset;

          const s = p.baseScale * (1.0 + progress * 3.5);
          dummy.position.set(px, py, pz);
          dummy.scale.set(s, s * 0.85, s);
          dummy.rotation.set(progress * 1.5, p.age * 2.0, 0);
          dummy.updateMatrix();

          smokeRef.current.setMatrixAt(i, dummy.matrix);
        }
        smokeRef.current.instanceMatrix.needsUpdate = true;
      } else {
        smokeRef.current.visible = false;
      }
    }

    // 3. Takeoff Roll Turbofan Reheat Exhaust & Heat Shimmer
    if (exhaustRef.current) {
      const takeoffAc = simEngine.aircraft.find(
        (a) => a.phase === 'takeoff_roll' || a.phase === 'rotation_climb'
      );

      if (takeoffAc) {
        exhaustRef.current.visible = true;
        const forwardX = Math.sin(takeoffAc.heading);
        const forwardZ = Math.cos(takeoffAc.heading);
        const rightX = Math.cos(takeoffAc.heading);
        const rightZ = -Math.sin(takeoffAc.heading);

        for (let i = 0; i < EXHAUST_COUNT; i++) {
          const p = exhaustParticles[i];
          p.age += delta * 2.2;
          if (p.age >= p.lifetime) {
            p.age = 0;
          }

          const progress = p.age / p.lifetime;
          const streamDist = progress * 28.0;
          const px = takeoffAc.pos.x - forwardX * (streamDist + 2.0) + rightX * p.wingOffset;
          const py = takeoffAc.pos.y + 1.2 + (Math.random() - 0.5) * 0.4;
          const pz = takeoffAc.pos.z - forwardZ * (streamDist + 2.0) + rightZ * p.wingOffset;

          const s = (0.8 + progress * 2.6);
          dummy.position.set(px, py, pz);
          dummy.scale.set(s, s * 0.7, s);
          dummy.rotation.set(takeoffAc.pitch, takeoffAc.heading, 0);
          dummy.updateMatrix();

          exhaustRef.current.setMatrixAt(i, dummy.matrix);
        }
        exhaustRef.current.instanceMatrix.needsUpdate = true;
      } else {
        exhaustRef.current.visible = false;
      }
    }
  });

  if (!site) return null;

  return (
    <group name="AircraftEngineVFX">
      {/* 1. Touchdown Rubber Friction Smoke Particles */}
      <instancedMesh
        ref={smokeRef}
        args={[undefined, undefined, SMOKE_COUNT]}
        frustumCulled={false}
        visible={false}
      >
        <dodecahedronGeometry args={[0.9, 1]} />
        <meshStandardMaterial
          color="#e2e8f0"
          roughness={0.9}
          transparent
          opacity={0.42}
          depthWrite={false}
        />
      </instancedMesh>

      {/* 2. Takeoff Turbofan High-Thrust Jet Exhaust Trail */}
      <instancedMesh
        ref={exhaustRef}
        args={[undefined, undefined, EXHAUST_COUNT]}
        frustumCulled={false}
        visible={false}
      >
        <cylinderGeometry args={[0.6, 2.2, 5.0, 8]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#fbbf24"
          emissiveIntensity={1.8}
          transparent
          opacity={0.35}
          depthWrite={false}
        />
      </instancedMesh>

      {/* 3. APU Heat Distortion Spheres at Tail Cones of Docked Aircraft */}
      <group ref={apuRef}>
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
    </group>
  );
}
