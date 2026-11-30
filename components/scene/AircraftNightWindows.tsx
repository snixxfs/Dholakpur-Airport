'use client';

import React from 'react';
import { useWT } from '@/lib/store';

/**
 * Commercial Airliner Night Lighting Overlay
 * Adds illuminated warm cabin windows and dual green/red wingtip navigation lights at gate stands.
 */
export function AircraftNightWindows() {
  const timeOfDay = useWT((s) => s.timeOfDay);
  const activeSiteId = useWT((s) => s.activeSiteId);
  const site = useWT((s) => s.sites[activeSiteId]);

  if (!site || timeOfDay === 'day') return null;

  return (
    <group name="AirlinerNightCabinLighting">
      {site.gates.map((g) => {
        if (!g.flightId) return null;
        const gx = -45 + g.idx * 30;

        return (
          <group key={g.idx} position={[gx, 3.8, 22.5]}>
            {/* Port Cabin Window Strip (Warm passenger light) */}
            <mesh position={[-1.85, 0, 0]}>
              <boxGeometry args={[0.05, 0.4, 16]} />
              <meshBasicMaterial color="#fef08a" />
            </mesh>
            {/* Starboard Cabin Window Strip */}
            <mesh position={[1.85, 0, 0]}>
              <boxGeometry args={[0.05, 0.4, 16]} />
              <meshBasicMaterial color="#fef08a" />
            </mesh>
            {/* Cockpit Windshield Instrument Glow */}
            <mesh position={[0, 0.4, 11]}>
              <boxGeometry args={[1.4, 0.5, 0.1]} />
              <meshBasicMaterial color="#38bdf8" />
            </mesh>
            {/* Port Wingtip Red Nav Light */}
            <mesh position={[-18, 0, -2]}>
              <sphereGeometry args={[0.2, 8, 8]} />
              <meshBasicMaterial color="#ef4444" />
            </mesh>
            {/* Starboard Wingtip Green Nav Light */}
            <mesh position={[18, 0, -2]}>
              <sphereGeometry args={[0.2, 8, 8]} />
              <meshBasicMaterial color="#22c55e" />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
