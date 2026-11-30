'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useWT } from '@/lib/store';

/**
 * Airfield Lighted Windsock Mast (ICAO standard orange/white nylon wind cone)
 * Rotates dynamically based on the active weather engine wind heading. Located at [-60, 0, -48].
 */
export function WindsockMast() {
  const weatherCondition = useWT((s) => s.weatherCondition);
  const sockRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!sockRef.current) return;
    // Rotate windsock to trail opposite to wind heading (wind blowing from heading towards opposite)
    const targetRotY = THREE.MathUtils.degToRad(weatherCondition.windHeading + 180);
    sockRef.current.rotation.y = THREE.MathUtils.lerp(sockRef.current.rotation.y, targetRotY, 0.05);
  });

  return (
    <group position={[-60, 0, -48]} name="IlluminatedWindsock">
      {/* Concrete Foundation Base */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[1.2, 1.4, 0.4, 16]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.8} />
      </mesh>
      {/* Tilt-down Steel Support Mast */}
      <mesh position={[0, 4.0, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.14, 7.6, 12]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.7} />
      </mesh>
      {/* Overhead Quad Floodlights Bracket */}
      <mesh position={[0, 8.0, 0]}>
        <boxGeometry args={[0.8, 0.1, 0.8]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
      <pointLight position={[0, 8.3, 0]} intensity={1.8} distance={20} color="#fef08a" />

      {/* Swiveling Windsock Frame & Cone */}
      <group ref={sockRef} position={[0, 7.4, 0]}>
        {/* Metal Swivel Ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.6, 0.05, 8, 16]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.8} />
        </mesh>
        {/* Orange and White Striped Fabric Cone */}
        <mesh position={[0, 0, 1.6]} rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.6, 3.2, 16, 1, true]} />
          <meshStandardMaterial color="#ea580c" roughness={0.9} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}
