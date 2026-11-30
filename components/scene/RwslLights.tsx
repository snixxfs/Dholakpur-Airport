'use client';

import React from 'react';
import { useWT } from '@/lib/store';

/**
 * Runway Status Lights (RWSL) / Runway Entrance Lights (REL)
 * Active automated ground safety system: turns brilliant red when Runway 09L is occupied.
 */
export function RwslLights() {
  const activeSiteId = useWT((s) => s.activeSiteId);
  const site = useWT((s) => s.sites[activeSiteId]);
  const isRunwayOccupied = Boolean(site?.runwayOccupied);

  // Runway 09L Holding Points (TWY A1, TWY A2, Lineup)
  const holdBars: [number, number, number][] = [
    [-110, 0.12, -45],
    [-20, 0.12, -45],
    [60, 0.12, -45],
  ];

  return (
    <group name="RunwayStatusLights">
      {holdBars.map(([x, y, z], barIdx) => (
        <group key={`rwsl-${barIdx}`} position={[x, y, z]}>
          {[-4, -2, 0, 2, 4].map((dx) => (
            <group key={dx} position={[dx, 0, 0]}>
              <mesh rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.25, 8]} />
                <meshBasicMaterial color={isRunwayOccupied ? '#ef4444' : '#334155'} />
              </mesh>
              {isRunwayOccupied && (
                <pointLight position={[0, 0.3, 0]} intensity={1.2} distance={6} color="#ef4444" />
              )}
            </group>
          ))}
        </group>
      ))}
    </group>
  );
}
