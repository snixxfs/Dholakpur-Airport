'use client';

import React from 'react';
import { useWT } from '@/lib/store';

export function RadarHud({ bottomOpen = true }: { bottomOpen?: boolean }) {
  const activeSiteId = useWT((s) => s.activeSiteId);
  const site = useWT((s) => s.sites[activeSiteId]);
  const [open, setOpen] = React.useState(false);

  if (!site) return null;

  return (
    <div className={`radar-hud-container ${bottomOpen ? '' : 'is-bottom-collapsed'}`}>
      {open ? (
        <div
          style={{
            width: '260px',
            height: '260px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(6,78,59,0.95) 0%, rgba(2,44,34,0.98) 100%)',
            border: '2px solid #10b981',
            boxShadow: '0 0 20px rgba(16,185,129,0.4)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Radar Range Rings */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '180px',
              height: '180px',
              border: '1px dashed rgba(16,185,129,0.4)',
              borderRadius: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '90px',
              height: '90px',
              border: '1px dashed rgba(16,185,129,0.4)',
              borderRadius: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          />
          {/* Sweep Line */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '130px',
              height: '2px',
              background: 'linear-gradient(to right, transparent, #34d399)',
              transformOrigin: '0% 0%',
              animation: 'spin 4s linear infinite',
            }}
          />
          {/* Header Tag */}
          <div
            style={{
              position: 'absolute',
              top: '12px',
              left: '50%',
              transform: 'translateX(-50%)',
              fontSize: '10px',
              color: '#34d399',
              fontWeight: 'bold',
              letterSpacing: '1px',
            }}
          >
            VOBL PSR · 24 NM
          </div>
          {/* Aircraft Targets */}
          {site.flights.slice(0, 5).map((f, i) => {
            const angle = (i * 72 * Math.PI) / 180;
            const dist = 40 + i * 18;
            const x = 130 + Math.cos(angle) * dist;
            const y = 130 + Math.sin(angle) * dist;
            return (
              <div
                key={f.id}
                style={{
                  position: 'absolute',
                  top: `${y}px`,
                  left: `${x}px`,
                  transform: 'translate(-50%, -50%)',
                  textAlign: 'left',
                }}
              >
                <div style={{ width: '6px', height: '6px', background: '#10b981', borderRadius: '50%' }} />
                <div style={{ fontSize: '9px', color: '#6ee7b7', lineHeight: '1.1', whiteSpace: 'nowrap' }}>
                  <b>{f.flightNumber}</b>
                  <br />
                  FL{Math.max(10, Math.round(f.altitudeMeters / 30))} · {f.speedKnots}KT
                </div>
              </div>
            );
          })}
          {/* Close button */}
          <button
            onClick={() => setOpen(false)}
            style={{
              position: 'absolute',
              bottom: '12px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'rgba(2,44,34,0.8)',
              border: '1px solid #10b981',
              color: '#34d399',
              fontSize: '9px',
              padding: '2px 8px',
              borderRadius: '10px',
              cursor: 'pointer',
            }}
          >
            Close Scope
          </button>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          style={{
            background: 'rgba(6,78,59,0.9)',
            border: '1px solid #10b981',
            color: '#34d399',
            fontSize: '11px',
            fontWeight: 'bold',
            padding: '6px 12px',
            borderRadius: '6px',
            cursor: 'pointer',
            boxShadow: '0 2px 10px rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
          Open Radar Scope
        </button>
      )}
    </div>
  );
}
