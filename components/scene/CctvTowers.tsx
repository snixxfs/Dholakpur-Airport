'use client';

import React from 'react';

/**
 * Airside Perimeter Security CCTV Surveillance Towers
 * High-mast perimeter monitoring stations equipped with infrared PTZ domes and microwave intrusion radar.
 */
export function CctvTowers() {
  const towerCoords: [number, number, number][] = [
    [-130, 0, -110],
    [-20, 0, -110],
    [90, 0, -110],
  ];

  return (
    <group name="PerimeterCctvTowers">
      {towerCoords.map(([x, y, z], idx) => (
        <group key={idx} position={[x, 0, z]}>
          {/* Concrete Base */}
          <mesh position={[0, 0.3, 0]}>
            <cylinderGeometry args={[0.6, 0.7, 0.6, 8]} />
            <meshStandardMaterial color="#64748b" roughness={0.8} />
          </mesh>
          {/* Tubular Steel Mast */}
          <mesh position={[0, 5.0, 0]} castShadow>
            <cylinderGeometry args={[0.12, 0.16, 9.4, 8]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.7} />
          </mesh>
          {/* Dual Crossbar Mounting Bracket */}
          <mesh position={[0, 9.6, 0]}>
            <boxGeometry args={[1.4, 0.1, 0.2]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
          {/* Left PTZ Dome Camera Housing */}
          <mesh position={[-0.6, 9.3, 0]}>
            <sphereGeometry args={[0.2, 12, 12]} />
            <meshStandardMaterial color="#0f172a" roughness={0.2} />
          </mesh>
          {/* Right Thermal Imaging Camera */}
          <mesh position={[0.6, 9.3, 0]}>
            <boxGeometry args={[0.3, 0.25, 0.4]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
        </group>
      ))}
    </group>
  );
}
