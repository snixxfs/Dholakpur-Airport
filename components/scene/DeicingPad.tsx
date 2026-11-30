'use client';

import React from 'react';

/**
 * Dedicated Aircraft De-icing & High-Power Engine Run-up Stand
 * Features angled blast deflectors and glycol collection drains at [-145, 0, -35].
 */
export function DeicingPad() {
  return (
    <group position={[-145, 0, -35]} name="DeicingRunupPad">
      {/* High-strength reinforced concrete pad */}
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <boxGeometry args={[30, 0.1, 30]} />
        <meshStandardMaterial color="#475569" roughness={0.7} />
      </mesh>

      {/* Yellow lead-in aircraft parking alignment line */}
      <mesh position={[0, 0.11, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.3, 26]} />
        <meshBasicMaterial color="#eab308" />
      </mesh>

      {/* Heavy Curved Jet Blast Deflector Fence */}
      <group position={[0, 0, -14]} rotation={[0.3, 0, 0]}>
        <mesh position={[0, 2.5, 0]} castShadow>
          <boxGeometry args={[26, 5, 0.3]} />
          <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.4} />
        </mesh>
      </group>

      {/* Telescopic De-icing Boom Truck (Stood by) */}
      <group position={[11, 0, 4]}>
        <mesh position={[0, 1.2, 0]} castShadow>
          <boxGeometry args={[3.0, 2.4, 7.5]} />
          <meshStandardMaterial color="#eab308" roughness={0.3} />
        </mesh>
        {/* Telescopic Crane Boom Arm */}
        <mesh position={[0, 3.8, -1]} rotation={[-0.4, 0, 0]}>
          <boxGeometry args={[0.6, 0.6, 6]} />
          <meshStandardMaterial color="#475569" metalness={0.8} />
        </mesh>
      </group>
    </group>
  );
}
