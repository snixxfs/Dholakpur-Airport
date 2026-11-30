'use client';

import React from 'react';

/**
 * Airside "FOLLOW ME" Operations Escort Car
 * High-visibility checkered SUV with illuminated roof message board stationed at taxiway entrance.
 */
export function FollowMeCar() {
  return (
    <group position={[62, 0, 8]} rotation={[0, -0.6, 0]} name="FollowMeVehicle">
      {/* Vehicle Body Chassis */}
      <mesh position={[0, 0.7, 0]} castShadow>
        <boxGeometry args={[2.2, 1.1, 4.6]} />
        <meshStandardMaterial color="#facc15" roughness={0.3} metalness={0.2} />
      </mesh>
      {/* Black and Yellow Checkerboard side markings */}
      <mesh position={[1.12, 0.65, 0]}>
        <planeGeometry args={[0.02, 3.8]} />
        <meshBasicMaterial color="#0f172a" />
      </mesh>
      <mesh position={[-1.12, 0.65, 0]}>
        <planeGeometry args={[0.02, 3.8]} />
        <meshBasicMaterial color="#0f172a" />
      </mesh>
      {/* Cabin Windshield & Glass */}
      <mesh position={[0, 1.4, 0.2]} castShadow>
        <boxGeometry args={[2.0, 0.7, 2.2]} />
        <meshStandardMaterial color="#0f172a" roughness={0.1} />
      </mesh>
      {/* Roof "FOLLOW ME" Illuminated Sign Board */}
      <group position={[0, 1.95, -0.4]}>
        <mesh castShadow>
          <boxGeometry args={[1.8, 0.45, 0.3]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        {/* Amber LED Glow */}
        <mesh position={[0, 0, 0.16]}>
          <planeGeometry args={[1.6, 0.35]} />
          <meshBasicMaterial color="#f59e0b" />
        </mesh>
        <pointLight position={[0, 0.3, 0.3]} intensity={1.5} distance={10} color="#f59e0b" />
      </group>
    </group>
  );
}
