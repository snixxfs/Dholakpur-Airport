'use client';

import React from 'react';

/**
 * VIP Heli-Taxi Passenger Executive Lounge & Flight Operations Pavilion
 * Located adjacent to the VIP Helipad touchdown ring at [-95, 0, 48].
 */
export function HelipadLounge() {
  return (
    <group position={[-95, 0, 48]} name="HelipadExecutiveLounge">
      {/* Modern Glass & Timber Pavilion Building */}
      <mesh position={[0, 2.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[14, 5, 10]} />
        <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Panoramic Glass Window Wall Facing Helipad */}
      <mesh position={[-7.05, 2.5, 0]}>
        <planeGeometry args={[0.02, 9.2]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.65} />
      </mesh>

      {/* Overhanging Timber Canopy Roof */}
      <mesh position={[0, 5.2, 0]} castShadow>
        <boxGeometry args={[16.5, 0.4, 12.5]} />
        <meshStandardMaterial color="#78350f" roughness={0.6} />
      </mesh>

      {/* Exterior VIP Passenger Boarding Walkway with Bollard Lights */}
      {[-4, -2, 0, 2, 4].map((dz) => (
        <group key={dz} position={[-8.5, 0, dz]}>
          <mesh position={[0, 0.4, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.8, 8]} />
            <meshStandardMaterial color="#475569" />
          </mesh>
          <pointLight position={[0, 0.8, 0]} intensity={0.8} distance={6} color="#fef08a" />
        </group>
      ))}
    </group>
  );
}
