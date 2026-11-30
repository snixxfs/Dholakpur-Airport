'use client';

import React from 'react';

/**
 * 28-Meter Apron High-Mast Floodlight Towers
 * Lattice steel towers equipped with octuple high-lumen LED projector fixtures and safety climbing ladders.
 */
export function FloodlightTowers() {
  const towerPositions: [number, number, number][] = [
    [-65, 0, 32],
    [0, 0, 32],
    [65, 0, 32],
  ];

  return (
    <group name="ApronFloodlightTowers">
      {towerPositions.map(([x, y, z], idx) => (
        <group key={idx} position={[x, y, z]}>
          {/* Reinforced Concrete Foundation Pier */}
          <mesh position={[0, 0.4, 0]}>
            <cylinderGeometry args={[1.2, 1.4, 0.8, 8]} />
            <meshStandardMaterial color="#64748b" roughness={0.9} />
          </mesh>
          {/* Tapered Octagonal Steel Lattice Mast */}
          <mesh position={[0, 12, 0]} castShadow>
            <cylinderGeometry args={[0.35, 0.75, 23, 8]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.3} />
          </mesh>
          {/* Maintenance Platform Ring */}
          <mesh position={[0, 23.2, 0]}>
            <cylinderGeometry args={[1.5, 1.5, 0.2, 12]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
          {/* Octuple High-Lumen Floodlight Array Head */}
          {[-1.2, -0.4, 0.4, 1.2].map((ox) => (
            <mesh key={ox} position={[ox, 24.2, 0.8]} rotation={[0.4, 0, 0]}>
              <boxGeometry args={[0.6, 0.4, 0.3]} />
              <meshBasicMaterial color="#fef08a" />
            </mesh>
          ))}
          {/* Aviation Obstruction Red Strobe at Mast Tip */}
          <mesh position={[0, 24.8, 0]}>
            <sphereGeometry args={[0.18, 8, 8]} />
            <meshBasicMaterial color="#ef4444" />
          </mesh>
        </group>
      ))}
    </group>
  );
}
