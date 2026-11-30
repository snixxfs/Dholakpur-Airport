'use client';

import React from 'react';

/**
 * Runway Visual Range (RVR) Transmissometer Towers & Forward Scatter Sensors
 * Stationed at Touchdown (x = -80), Midpoint (x = 0), and Rollout (x = 80)
 */
export function RvrSensors() {
  const runwayZ = -88; // 16m north of runway centerline
  const positions = [-80, 0, 80];

  return (
    <group name="RvrTransmissometers">
      {positions.map((x, idx) => (
        <group key={x} position={[x, 0, runwayZ]}>
          {/* Concrete equipment pad */}
          <mesh position={[0, 0.1, 0]}>
            <boxGeometry args={[3.2, 0.2, 2.4]} />
            <meshStandardMaterial color="#94a3b8" roughness={0.9} />
          </mesh>
          {/* Solar power array */}
          <mesh position={[1.0, 1.2, 0]} rotation={[0.4, 0, 0]}>
            <boxGeometry args={[1.2, 0.05, 1.4]} />
            <meshStandardMaterial color="#1e3a8a" roughness={0.2} metalness={0.8} />
          </mesh>
          {/* Transmissometer Projector Mast */}
          <mesh position={[-0.8, 1.5, -0.6]} castShadow>
            <cylinderGeometry args={[0.08, 0.1, 3.0, 8]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.3} />
          </mesh>
          {/* Projector Optical Head */}
          <mesh position={[-0.8, 3.0, -0.6]}>
            <boxGeometry args={[0.3, 0.25, 0.5]} />
            <meshStandardMaterial color="#eab308" />
          </mesh>
          {/* Transmissometer Receiver Mast */}
          <mesh position={[-0.8, 1.5, 0.6]} castShadow>
            <cylinderGeometry args={[0.08, 0.1, 3.0, 8]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.3} />
          </mesh>
          {/* Receiver Optical Head */}
          <mesh position={[-0.8, 3.0, 0.6]}>
            <boxGeometry args={[0.3, 0.25, 0.5]} />
            <meshStandardMaterial color="#eab308" />
          </mesh>
        </group>
      ))}
    </group>
  );
}
