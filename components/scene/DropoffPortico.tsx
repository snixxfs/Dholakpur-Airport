'use client';

import React from 'react';

/**
 * Terminal Landside Elevated Departures Portico & Curbside Drop-off Ramps
 * Sheltered vehicular passenger drop-off portico at [0, 0, -56].
 */
export function DropoffPortico() {
  return (
    <group position={[0, 0, -56]} name="DeparturesPortico">
      {/* Elevated Viaduct Roadway Deck */}
      <mesh position={[0, 4.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[95, 0.8, 12]} />
        <meshStandardMaterial color="#334155" roughness={0.8} />
      </mesh>

      {/* Heavy Cylindrical Viaduct Bridge Support Piers */}
      {[-36, -18, 0, 18, 36].map((px) => (
        <mesh key={px} position={[px, 2.1, 0]} castShadow>
          <cylinderGeometry args={[0.9, 1.1, 4.2, 16]} />
          <meshStandardMaterial color="#64748b" roughness={0.7} />
        </mesh>
      ))}

      {/* White Tensile Fabric Drop-Off Canopy Roofs */}
      {[-30, -10, 10, 30].map((cx) => (
        <group key={cx} position={[cx, 7.8, 0]}>
          {/* Slanted canopy membrane */}
          <mesh rotation={[0.15, 0, 0]} castShadow>
            <boxGeometry args={[16, 0.15, 14]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.4} />
          </mesh>
          {/* Steel Y-Shape Canopy Support Masts */}
          <mesh position={[0, -1.8, 0]} castShadow>
            <cylinderGeometry args={[0.2, 0.25, 3.6, 8]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
