'use client';

import React from 'react';
import { useWT } from '@/lib/store';

/**
 * Airside Hydrant Dispenser Fuel Trucks
 * Indian Oil Aviation / Bharat Petroleum hydrant dispenser trucks connected to underground fuel pits.
 */
export function FuelTrucks() {
  const activeSiteId = useWT((s) => s.activeSiteId);
  const site = useWT((s) => s.sites[activeSiteId]);
  const stands = [-45, -15, 15, 45];

  if (!site) return null;

  return (
    <group name="AviationFuelHydrantTrucks">
      {stands.map((gx, idx) => {
        const flight = site.flights.find((f) => f.gate === idx);
        const isRefueling = flight && ['unloading', 'servicing', 'boarding'].includes(flight.phase);

        return (
          <group key={gx} position={[gx - 8.5, 0, 20]} rotation={[0, 0.3, 0]}>
            {/* Truck Chassis */}
            <mesh position={[0, 0.65, 0]} castShadow>
              <boxGeometry args={[2.2, 1.1, 5.8]} />
              <meshStandardMaterial color="#ffffff" roughness={0.3} />
            </mesh>
            {/* Indian Oil Aviation Blue Stripe */}
            <mesh position={[1.12, 0.65, 0]}>
              <planeGeometry args={[0.02, 4.2]} />
              <meshBasicMaterial color="#0284c7" />
            </mesh>
            {/* Fuel Pumping Filter & Meter Manifold */}
            <mesh position={[0, 1.4, -0.6]} castShadow>
              <cylinderGeometry args={[0.6, 0.6, 2.8, 12]} />
              <meshStandardMaterial color="#475569" metalness={0.8} />
            </mesh>
            {/* Elevated Wing Fueling Platform Lift Arm */}
            {isRefueling && (
              <group position={[0, 2.2, 1.2]} rotation={[-0.4, 0, 0]}>
                <mesh castShadow>
                  <boxGeometry args={[0.4, 0.4, 3.2]} />
                  <meshStandardMaterial color="#eab308" />
                </mesh>
                {/* Hose line going towards aircraft starboard wing */}
                <mesh position={[0, 1.2, 1.4]}>
                  <cylinderGeometry args={[0.06, 0.06, 2.2, 8]} />
                  <meshStandardMaterial color="#0f172a" roughness={0.9} />
                </mesh>
              </group>
            )}
          </group>
        );
      })}
    </group>
  );
}
