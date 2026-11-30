'use client';

import React from 'react';

/**
 * Terminal 2 Interior Departures Concourse
 * Visible through the high-transmittance glass curtain wall: gate waiting lounges,
 * boarding podium counters, and duty-free retail kiosks.
 */
export function TerminalInterior() {
  const gateXCoords = [-45, -15, 15, 45];

  return (
    <group position={[0, 4.5, -2]} name="TerminalInteriorLounge">
      {/* Concourse Flooring Base */}
      <mesh position={[0, -0.4, 0]}>
        <boxGeometry args={[110, 0.2, 18]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.3} metalness={0.1} />
      </mesh>

      {/* Gate Waiting Lounge Benches & Boarding Counters */}
      {gateXCoords.map((gx) => (
        <group key={gx} position={[gx, 0, 0]}>
          {/* Boarding Gate Counter Podium */}
          <mesh position={[0, 0.6, 6]} castShadow>
            <boxGeometry args={[4.2, 1.2, 1.2]} />
            <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.8} />
          </mesh>
          {/* Dual Rows of Modern Lounge Seating */}
          {[-3, 3].map((dx) => (
            <mesh key={dx} position={[dx, 0.4, 1]} castShadow>
              <boxGeometry args={[1.2, 0.8, 6.0]} />
              <meshStandardMaterial color="#0284c7" roughness={0.6} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Duty-Free & Coffee Retail Pavilion Kiosks */}
      {[-30, 0, 30].map((kx) => (
        <group key={kx} position={[kx, 1.5, -5]}>
          <mesh castShadow>
            <boxGeometry args={[8.0, 3.0, 3.5]} />
            <meshStandardMaterial color="#1e293b" roughness={0.4} />
          </mesh>
          {/* Warm Interior Lighting Strip */}
          <pointLight position={[0, 1.2, 0]} intensity={1.8} distance={15} color="#fef08a" />
        </group>
      ))}
    </group>
  );
}
