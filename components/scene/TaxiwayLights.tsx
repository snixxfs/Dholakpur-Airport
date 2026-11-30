'use client';

import React from 'react';

/**
 * Rapid Exit Taxiway (RET) & Apron Taxiway Inset Green Centerline Pavement Lights
 * Alternating green and amber ICAO standard coded lead-off lights into Taxiway Alpha.
 */
export function TaxiwayLights() {
  // Runway turnoff centerline coords
  const leadOffCoords: [number, number, number][] = [
    [-30, 0.12, -72],
    [-20, 0.12, -68],
    [-10, 0.12, -62],
    [0, 0.12, -54],
    [10, 0.12, -45],
    [20, 0.12, -35],
    [30, 0.12, -24],
    [40, 0.12, -12],
    [45, 0.12, 0],
  ];

  const apronCenterlineX = [-45, -30, -15, 0, 15, 30, 45, 60, 75];

  return (
    <group name="TaxiwayInsetLighting">
      {/* Rapid Exit Lead-off Lights (Alternating Green / Amber) */}
      {leadOffCoords.map(([x, y, z], i) => (
        <group key={`ret-${i}`} position={[x, y, z]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.22, 8]} />
            <meshBasicMaterial color={i % 2 === 0 ? '#22c55e' : '#f59e0b'} />
          </mesh>
          <pointLight
            position={[0, 0.2, 0]}
            intensity={0.6}
            distance={5}
            color={i % 2 === 0 ? '#22c55e' : '#f59e0b'}
          />
        </group>
      ))}

      {/* Parallel Taxiway Alpha Green Inset Lights */}
      {apronCenterlineX.map((x) => (
        <group key={`twy-${x}`} position={[x, 0.12, 2]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.2, 8]} />
            <meshBasicMaterial color="#22c55e" />
          </mesh>
          <pointLight position={[0, 0.15, 0]} intensity={0.4} distance={4} color="#22c55e" />
        </group>
      ))}
    </group>
  );
}
