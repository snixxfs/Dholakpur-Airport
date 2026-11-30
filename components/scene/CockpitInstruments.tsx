'use client';

import React from 'react';
import { useWT } from '@/lib/store';

/**
 * Commercial Airliner Electronic Flight Instrument System (EFIS)
 * Simulated PFD (Primary Flight Display) and ND (Navigation Display) mounted on cockpit glare shield.
 */
export function CockpitInstruments() {
  const cameraPreset = useWT((s) => s.cameraPreset);

  if (cameraPreset !== 'cockpit') return null;

  return (
    <group position={[-160, 8.5, -72]} rotation={[0, Math.PI / 2, 0]} name="CockpitAvionicsHUD">
      {/* Glare Shield Panel */}
      <mesh position={[0, -0.6, 0]}>
        <boxGeometry args={[4.2, 0.4, 1.2]} />
        <meshStandardMaterial color="#090d16" roughness={0.9} />
      </mesh>

      {/* Primary Flight Display (PFD) - Artificial Horizon & Altitude Tape */}
      <group position={[-1.2, 0, 0]}>
        <mesh>
          <planeGeometry args={[1.6, 1.4]} />
          <meshBasicMaterial color="#0284c7" />
        </mesh>
        {/* Ground Brown Half */}
        <mesh position={[0, -0.35, 0.01]}>
          <planeGeometry args={[1.58, 0.68]} />
          <meshBasicMaterial color="#78350f" />
        </mesh>
        {/* Aircraft Attitude Symbol (Yellow Crosshair) */}
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[0.4, 0.05]} />
          <meshBasicMaterial color="#facc15" />
        </mesh>
      </group>

      {/* Navigation Display (ND) - Heading Rose & Map Vector */}
      <group position={[1.2, 0, 0]}>
        <mesh>
          <planeGeometry args={[1.6, 1.4]} />
          <meshBasicMaterial color="#020617" />
        </mesh>
        {/* Compass Heading Arc */}
        <mesh position={[0, 0, 0.01]} rotation={[0, 0, 0]}>
          <circleGeometry args={[0.55, 24, 0, Math.PI]} />
          <meshBasicMaterial color="#22c55e" wireframe />
        </mesh>
        {/* Runway 09L Course Pointer */}
        <mesh position={[0, 0.15, 0.02]}>
          <planeGeometry args={[0.04, 0.5]} />
          <meshBasicMaterial color="#ec4899" />
        </mesh>
      </group>
    </group>
  );
}
