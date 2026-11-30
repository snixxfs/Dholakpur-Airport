'use client';

import React from 'react';

/**
 * Runway Distance-to-Go Markers (DTGM)
 * ICAO standard black signs with illuminated white numerals spaced along Runway 09L borders.
 */
export function DtgmMarkers() {
  const runwayZ = -72;
  const markers = [
    { x: -100, num: 9 },
    { x: -70, num: 8 },
    { x: -40, num: 7 },
    { x: -10, num: 6 },
    { x: 20, num: 5 },
    { x: 50, num: 4 },
    { x: 80, num: 3 },
    { x: 110, num: 2 },
  ];

  return (
    <group name="DistanceToGoMarkers">
      {markers.map((m) => (
        <group key={m.x}>
          {/* North Runway Edge Marker */}
          <group position={[m.x, 0, runwayZ - 14]}>
            <mesh position={[0, 0.7, 0]} castShadow>
              <boxGeometry args={[0.2, 1.4, 1.1]} />
              <meshStandardMaterial color="#020617" roughness={0.3} />
            </mesh>
            {/* White numeral panel */}
            <mesh position={[0.11, 0.7, 0]}>
              <planeGeometry args={[1.0, 1.2]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>

          {/* South Runway Edge Marker */}
          <group position={[m.x, 0, runwayZ + 14]}>
            <mesh position={[0, 0.7, 0]} castShadow>
              <boxGeometry args={[0.2, 1.4, 1.1]} />
              <meshStandardMaterial color="#020617" roughness={0.3} />
            </mesh>
            <mesh position={[0.11, 0.7, 0]}>
              <planeGeometry args={[1.0, 1.2]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}
