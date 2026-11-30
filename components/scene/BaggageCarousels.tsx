'use client';

import React from 'react';

/**
 * Terminal Arrivals Level Baggage Claim Hall
 * 4 Oval racetrack motorized luggage reclaim carousels located on the ground floor [0, 0, -22].
 */
export function BaggageCarousels() {
  const carouselX = [-24, -8, 8, 24];

  return (
    <group position={[0, 0.4, -22]} name="BaggageClaimHall">
      {carouselX.map((cx, idx) => (
        <group key={cx} position={[cx, 0, 0]}>
          {/* Oval Racetrack Carousel Slats (Metal frame) */}
          <mesh position={[0, 0.3, 0]} castShadow>
            <boxGeometry args={[8.5, 0.5, 4.5]} />
            <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
          </mesh>
          {/* Slanted rubber baggage delivery deck */}
          <mesh position={[0, 0.58, 0]}>
            <boxGeometry args={[7.8, 0.1, 3.8]} />
            <meshStandardMaterial color="#0f172a" roughness={0.9} />
          </mesh>
          {/* Luggage items circulating on carousel */}
          {[-2.5, -0.8, 1.2, 2.6].map((lx, i) => (
            <mesh key={lx} position={[lx, 0.85, (i % 2 === 0 ? 1.2 : -1.2)]} castShadow>
              <boxGeometry args={[0.7, 0.4, 0.5]} />
              <meshStandardMaterial color={i === 0 ? '#dc2626' : i === 1 ? '#0284c7' : '#1e293b'} />
            </mesh>
          ))}
          {/* Overhead Carousel Number Banner (e.g., Carousel 1, 2, 3, 4) */}
          <group position={[0, 3.2, 0]}>
            <mesh>
              <boxGeometry args={[2.4, 0.8, 0.2]} />
              <meshStandardMaterial color="#0284c7" />
            </mesh>
            <pointLight position={[0, -0.5, 0]} intensity={1.0} distance={8} color="#38bdf8" />
          </group>
        </group>
      ))}
    </group>
  );
}
