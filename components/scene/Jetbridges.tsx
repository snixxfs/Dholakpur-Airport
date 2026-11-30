'use client';

import React from 'react';
import { useWT } from '@/lib/store';

/**
 * Apron Telescopic Glass-and-Steel Passenger Boarding Bridges (PBB / Jetways)
 * Dual-tunnel articulating aerobridges connecting terminal gates 201-204 to aircraft forward doors.
 */
export function Jetbridges() {
  const activeSiteId = useWT((s) => s.activeSiteId);
  const site = useWT((s) => s.sites[activeSiteId]);

  if (!site) return null;

  return (
    <group name="PassengerJetbridges">
      {site.gates.map((g) => {
        const gx = -45 + g.idx * 30;
        const flight = site.flights.find((f) => f.id === g.flightId);
        const isExtended = flight && ['parked', 'disembarking', 'unloading', 'servicing', 'boarding'].includes(flight.phase);

        return (
          <group key={g.idx} position={[gx, 0, 10]}>
            {/* Fixed Terminal Rotunda Column */}
            <mesh position={[0, 4.0, 0]} castShadow>
              <cylinderGeometry args={[1.6, 1.8, 8.0, 16]} />
              <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
            </mesh>
            {/* Elevation Pivot Housing */}
            <mesh position={[0, 7.8, 0]}>
              <sphereGeometry args={[1.8, 16, 12]} />
              <meshStandardMaterial color="#64748b" metalness={0.7} roughness={0.3} />
            </mesh>
            {/* Telescopic Tunnel Segment A (Inner) */}
            <group position={[0, 7.6, 0]} rotation={[0, isExtended ? 0.35 : 0.15, 0]}>
              <mesh position={[0, 0, 6]} castShadow>
                <boxGeometry args={[2.4, 2.6, 12]} />
                <meshStandardMaterial color="#e2e8f0" roughness={0.4} metalness={0.3} />
              </mesh>
              {/* Glass viewing windows along the jetway tunnel */}
              <mesh position={[1.22, 0.1, 6]}>
                <planeGeometry args={[0.02, 10]} />
                <meshBasicMaterial color="#38bdf8" transparent opacity={0.6} />
              </mesh>
              {/* Telescopic Tunnel Segment B (Outer Cab) */}
              <group position={[0, 0, 12]} rotation={[0, isExtended ? -0.2 : 0, 0]}>
                <mesh position={[0, 0, 4]} castShadow>
                  <boxGeometry args={[2.6, 2.8, 8]} />
                  <meshStandardMaterial color="#cbd5e1" roughness={0.4} />
                </mesh>
                {/* Aircraft Docking Accordion Bumper (Flexible black rubber) */}
                <mesh position={[0, 0, 8.2]}>
                  <boxGeometry args={[2.8, 3.0, 0.5]} />
                  <meshStandardMaterial color="#0f172a" roughness={0.9} />
                </mesh>
              </group>
              {/* Hydraulic Wheel Bogie Support */}
              <mesh position={[0, -3.8, 10]}>
                <cylinderGeometry args={[0.2, 0.2, 7.6, 8]} />
                <meshStandardMaterial color="#1e293b" metalness={0.8} />
              </mesh>
            </group>
          </group>
        );
      })}
    </group>
  );
}
