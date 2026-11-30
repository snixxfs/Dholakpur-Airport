'use client';

import React from 'react';

/**
 * Kempegowda Terminal 2 "Terminal in a Garden" Landside Plaza
 * Features outdoor engineered bamboo trellis pavilions, stepped terraced gardens,
 * and illuminated reflecting water pools. Located at [0, 0, -42].
 */
export function TerminalPlaza() {
  return (
    <group position={[0, 0, -42]} name="GardenPlaza">
      {/* Plaza Stone Paving */}
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <boxGeometry args={[70, 0.1, 24]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
      </mesh>

      {/* Central Lotus Reflecting Pond */}
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[32, 0.08, 12]} />
        <meshStandardMaterial color="#0284c7" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Engineered Timber & Bamboo Trellis Arches */}
      {[-24, -12, 0, 12, 24].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          {/* Vertical Timber Columns */}
          <mesh position={[0, 3.5, -8]} castShadow>
            <cylinderGeometry args={[0.35, 0.4, 7, 12]} />
            <meshStandardMaterial color="#78350f" roughness={0.7} />
          </mesh>
          <mesh position={[0, 3.5, 8]} castShadow>
            <cylinderGeometry args={[0.35, 0.4, 7, 12]} />
            <meshStandardMaterial color="#78350f" roughness={0.7} />
          </mesh>
          {/* Overhead Bamboo Lattice Beam */}
          <mesh position={[0, 7.2, 0]} castShadow>
            <boxGeometry args={[0.5, 0.4, 16.4]} />
            <meshStandardMaterial color="#92400e" roughness={0.6} />
          </mesh>
        </group>
      ))}

      {/* Terraced Planter Boxes with Lush Tropical Greenery */}
      {[-28, 28].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh position={[0, 0.6, 0]} castShadow>
            <boxGeometry args={[6, 1.2, 18]} />
            <meshStandardMaterial color="#475569" roughness={0.9} />
          </mesh>
          {/* Green foliage bed */}
          <mesh position={[0, 1.3, 0]}>
            <boxGeometry args={[5.6, 0.4, 17.6]} />
            <meshStandardMaterial color="#15803d" roughness={0.9} />
          </mesh>
        </group>
      ))}

      {/* Warm Garden Plaza Mood Lighting */}
      <pointLight position={[0, 4.5, 0]} intensity={1.5} distance={30} color="#fef08a" />
    </group>
  );
}
