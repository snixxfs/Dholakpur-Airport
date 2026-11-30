'use client';

import React from 'react';

/**
 * Airside Baggage Operations System: LD3 cargo container dollies,
 * electric baggage tractors, and inclined mobile conveyor belt loaders.
 */
export function BaggageSystem() {
  const stagingStands = [-45, -15, 15, 45];

  return (
    <group name="AirsideBaggageSystem">
      {stagingStands.map((gx, idx) => (
        <group key={gx} position={[gx + 8.5, 0, 22]}>
          {/* Electric Baggage Tractor */}
          <group position={[0, 0, 0]}>
            <mesh position={[0, 0.6, 0]} castShadow>
              <boxGeometry args={[1.5, 1.2, 2.8]} />
              <meshStandardMaterial color="#f59e0b" roughness={0.4} />
            </mesh>
            {/* Cab Roof Canopy */}
            <mesh position={[0, 1.4, -0.4]}>
              <boxGeometry args={[1.4, 0.1, 1.6]} />
              <meshStandardMaterial color="#1e293b" />
            </mesh>
            {/* Amber Flashing Strobe */}
            <mesh position={[0, 1.55, -0.4]}>
              <cylinderGeometry args={[0.08, 0.08, 0.2, 8]} />
              <meshBasicMaterial color="#f59e0b" />
            </mesh>
          </group>

          {/* LD3 Cargo Container Dolly 1 */}
          <group position={[0, 0, 3.8]}>
            <mesh position={[0, 0.3, 0]} castShadow>
              <boxGeometry args={[1.8, 0.4, 2.0]} />
              <meshStandardMaterial color="#475569" metalness={0.7} />
            </mesh>
            {/* Aluminum LD3 Aviation Container */}
            <mesh position={[0, 1.2, 0]} castShadow>
              <boxGeometry args={[1.5, 1.4, 1.6]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>

          {/* LD3 Cargo Container Dolly 2 */}
          <group position={[0, 0, 6.4]}>
            <mesh position={[0, 0.3, 0]} castShadow>
              <boxGeometry args={[1.8, 0.4, 2.0]} />
              <meshStandardMaterial color="#475569" metalness={0.7} />
            </mesh>
            <mesh position={[0, 1.2, 0]} castShadow>
              <boxGeometry args={[1.5, 1.4, 1.6]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>

          {/* Mobile Inclined Belt Loader */}
          <group position={[-3.5, 0, 1]} rotation={[0, 0.4, -0.25]}>
            <mesh position={[0, 1.4, 0]} castShadow>
              <boxGeometry args={[1.0, 0.2, 6.5]} />
              <meshStandardMaterial color="#334155" metalness={0.6} />
            </mesh>
            {/* Rubber conveyor belt */}
            <mesh position={[0, 1.52, 0]}>
              <boxGeometry args={[0.8, 0.04, 6.2]} />
              <meshStandardMaterial color="#0f172a" roughness={0.9} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}
