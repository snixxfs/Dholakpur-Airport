'use client';

import React from 'react';

/**
 * Airside 400Hz Ground Power Units (GPU) & Pre-Conditioned Air (PCA) Units
 * Towable diesel GPU carts supplying ground power at stands 201-204.
 */
export function GroundPower() {
  const stands = [-45, -15, 15, 45];

  return (
    <group name="GroundPowerUnits">
      {stands.map((gx) => (
        <group key={gx} position={[gx - 6, 0, 16]}>
          {/* GPU Trailer Chassis */}
          <mesh position={[0, 0.5, 0]} castShadow>
            <boxGeometry args={[1.6, 1.0, 2.6]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.4} />
          </mesh>
          {/* Blue Electrical Safety Striping */}
          <mesh position={[0.82, 0.5, 0]}>
            <planeGeometry args={[0.02, 2.2]} />
            <meshBasicMaterial color="#2563eb" />
          </mesh>
          {/* Exhaust Flue Pipe */}
          <mesh position={[0, 1.2, -0.6]}>
            <cylinderGeometry args={[0.08, 0.08, 0.4, 8]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          {/* Heavy 400Hz Yellow Power Cable */}
          <mesh position={[0.9, 0.1, 0.8]} rotation={[0, 0.5, 0]}>
            <boxGeometry args={[0.1, 0.08, 2.4]} />
            <meshBasicMaterial color="#eab308" />
          </mesh>
        </group>
      ))}
    </group>
  );
}
