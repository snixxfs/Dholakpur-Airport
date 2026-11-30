'use client';

import React, { useState } from 'react';
import { AlertTriangle, ChevronRight } from 'lucide-react';

export function NotamBanner() {
  const notams = [
    'VOBL A0842/26: RWY 09L ILS CAT-III AUTO-COUPLED APPROACH IN FORCE',
    'VOBL A0843/26: TAXIWAY ALPHA RET A1 & A2 CL LIGHTING FULLY OPERATIONAL',
    'VOBL A0844/26: VIP HELIPAD ACTIVE. MAINTAIN 500FT VERTICAL SEPARATION',
    'VOBL A0845/26: A-SMGCS LEVEL-4 RUNWAY STATUS LIGHTS (RWSL) ENGAGED',
  ];

  const [currentIdx, setCurrentIdx] = useState(0);

  const next = () => setCurrentIdx((i) => (i + 1) % notams.length);

  return (
    <div
      onClick={next}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        background: 'rgba(234, 179, 8, 0.12)',
        border: '1px solid rgba(234, 179, 8, 0.3)',
        padding: '4px 8px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '10px',
        color: '#fef08a',
        maxWidth: 'clamp(140px, 20vw, 320px)',
        minWidth: '0',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        flexShrink: 1,
      }}
      title="Click to cycle active aerodrome NOTAMs"
    >
      <AlertTriangle size={12} color="#eab308" style={{ flexShrink: 0 }} />
      <span style={{ fontWeight: 'bold', color: '#eab308', flexShrink: 0 }}>NOTAM</span>
      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {notams[currentIdx]}
      </span>
      <ChevronRight size={10} color="#ca8a04" style={{ flexShrink: 0 }} />
    </div>
  );
}
