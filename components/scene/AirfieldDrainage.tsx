'use client';

import React from 'react';

/**
 * Airfield Monsoon Stormwater Drainage System & Ecological Retention Basin
 * Concrete perimeter culverts and retention ponds situated between runway and taxiway.
 */
export function AirfieldDrainage() {
  return (
    <group position={[0, 0, -58]} name="AirfieldDrainageSystem">
      {/* Concrete Stormwater Canal Running Parallel to Runway 09L */}
      {[-80, -20, 40, 100].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          {/* Canal Concrete Trough */}
          <mesh position={[0, -0.2, 0]} receiveShadow>
            <boxGeometry args={[56, 0.6, 2.4]} />
            <meshStandardMaterial color="#64748b" roughness={0.9} />
          </mesh>
          {/* Water Invert Level */}
          <mesh position={[0, -0.1, 0]}>
            <boxGeometry args={[55.8, 0.1, 2.0]} />
            <meshStandardMaterial color="#0369a1" roughness={0.2} metalness={0.6} />
          </mesh>
        </group>
      ))}

      {/* Aerodrome Balancing Retention Basin (South Airside) */}
      <group position={[110, 0, 30]}>
        <mesh position={[0, -0.3, 0]} receiveShadow>
          <cylinderGeometry args={[14, 18, 0.8, 24]} />
          <meshStandardMaterial color="#334155" roughness={0.9} />
        </mesh>
        <mesh position={[0, -0.1, 0]}>
          <cylinderGeometry args={[13.5, 13.5, 0.2, 24]} />
          <meshStandardMaterial color="#0284c7" metalness={0.8} roughness={0.1} />
        </mesh>
      </group>
    </group>
  );
}
