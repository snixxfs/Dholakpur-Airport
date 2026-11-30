'use client';

import React from 'react';
import { useWT } from '@/lib/store';

/**
 * Visual Docking Guidance System (VDGS / SafeDock T1)
 * Laser radar automated parking sensor box mounted on the building wall facing each stand.
 */
export function VdgsDisplay() {
  const activeSiteId = useWT((s) => s.activeSiteId);
  const site = useWT((s) => s.sites[activeSiteId]);
  const stands = [-45, -15, 15, 45];

  if (!site) return null;

  return (
    <group name="VdgsDockingGuidance">
      {stands.map((gx, idx) => {
        const flight = site.flights.find((f) => f.gate === idx);
        const isDocked = flight && ['parked', 'disembarking', 'unloading', 'servicing', 'boarding'].includes(flight.phase);

        return (
          <group key={gx} position={[gx, 6.2, 11]}>
            {/* Housing Unit */}
            <mesh castShadow>
              <boxGeometry args={[1.6, 2.2, 0.4]} />
              <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.8} />
            </mesh>
            {/* LED Display Glass */}
            <mesh position={[0, 0, 0.22]}>
              <planeGeometry args={[1.4, 2.0]} />
              <meshBasicMaterial color="#020617" />
            </mesh>
            {/* Azimuth Centerline Green Bar */}
            <mesh position={[0, 0.2, 0.23]}>
              <planeGeometry args={[0.08, 1.2]} />
              <meshBasicMaterial color="#22c55e" />
            </mesh>
            {/* Stop / Slow Status LED */}
            <mesh position={[0, -0.6, 0.23]}>
              <planeGeometry args={[1.0, 0.3]} />
              <meshBasicMaterial color={isDocked ? '#ef4444' : flight ? '#eab308' : '#334155'} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
