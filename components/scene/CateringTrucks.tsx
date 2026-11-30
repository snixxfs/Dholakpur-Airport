'use client';

import React from 'react';
import { useWT } from '@/lib/store';

/**
 * Aircraft Catering High-Lift Trucks
 * Hydraulic scissor lift catering vans servicing starboard galley doors at stands 201-204.
 */
export function CateringTrucks() {
  const activeSiteId = useWT((s) => s.activeSiteId);
  const site = useWT((s) => s.sites[activeSiteId]);
  const stands = [-45, -15, 15, 45];

  if (!site) return null;

  return (
    <group name="CateringHighLiftTrucks">
      {stands.map((gx, idx) => {
        const flight = site.flights.find((f) => f.gate === idx);
        const isServicing = flight && ['unloading', 'servicing', 'boarding'].includes(flight.phase);

        return (
          <group key={gx} position={[gx + 5.5, 0, 24]}>
            {/* Truck Chassis Base */}
            <mesh position={[0, 0.7, 0]} castShadow>
              <boxGeometry args={[2.4, 1.2, 7.5]} />
              <meshStandardMaterial color="#ffffff" roughness={0.3} />
            </mesh>
            {/* Driver Cab */}
            <mesh position={[0, 1.3, 2.6]} castShadow>
              <boxGeometry args={[2.2, 1.1, 2.2]} />
              <meshStandardMaterial color="#0284c7" roughness={0.3} />
            </mesh>
            {/* Elevated Scissor Lift Van Body */}
            <group position={[0, isServicing ? 4.2 : 2.2, -0.6]}>
              <mesh castShadow>
                <boxGeometry args={[2.4, 2.4, 5.8]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.4} />
              </mesh>
              {/* Airline Catering Brand Stripe */}
              <mesh position={[1.22, 0, 0]}>
                <planeGeometry args={[0.02, 5.2]} />
                <meshBasicMaterial color="#0284c7" />
              </mesh>
              {/* Forward Walkway Canopy aligned with Door R1 */}
              {isServicing && (
                <mesh position={[-1.6, 0.4, 1.8]}>
                  <boxGeometry args={[1.6, 2.0, 1.2]} />
                  <meshStandardMaterial color="#475569" roughness={0.7} />
                </mesh>
              )}
            </group>
          </group>
        );
      })}
    </group>
  );
}
