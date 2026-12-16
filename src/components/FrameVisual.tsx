import { useEffect, useState } from 'react';
import type { VideoFrame } from '../data/siteContent';

interface FrameVisualProps {
  frame: VideoFrame;
  className?: string;
  objectFit?: 'cover' | 'contain';
}

function SceneSchematic({ frame }: { frame: VideoFrame }) {
  if (frame.id === 'frame-00' || frame.id === 'frame-01') {
    return (
      <svg
        viewBox="0 0 1280 720"
        className="w-full h-full bg-[#0B192C]"
        role="img"
        aria-label={frame.title}
      >
        <defs>
          <pattern id="grid-01" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1E293B" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="1280" height="720" fill="url(#grid-01)" />
        {/* Perimeter Zone */}
        <polygon
          points="240,560 440,180 860,180 1060,560"
          fill="rgba(0,158,227,0.08)"
          stroke="#009EE3"
          strokeWidth="2.5"
          strokeDasharray="10 6"
        />
        {/* Domschacht center */}
        <circle cx="640" cy="390" r="68" fill="#0F172A" stroke="#38BDF8" strokeWidth="3" />
        <circle cx="640" cy="390" r="32" fill="none" stroke="#10B981" strokeWidth="2" />
        <text x="640" y="395" textAnchor="middle" fill="#E2E8F0" fontSize="16" fontFamily="JetBrains Mono, monospace">
          DOMSCHACHT
        </text>
        {/* 3 Sensor nodes */}
        {[
          { x: 240, y: 560, label: 'SENSOR 01', angle: 'M240,560 L640,390' },
          { x: 440, y: 180, label: 'SENSOR 02', angle: 'M440,180 L640,390' },
          { x: 1060, y: 560, label: 'SENSOR 03', angle: 'M1060,560 L640,390' },
        ].map((s) => (
          <g key={s.label}>
            <path d={s.angle} stroke="#0066FF" strokeWidth="2" strokeDasharray="6 4" opacity="0.8" />
            <rect x={s.x - 58} y={s.y - 20} width="116" height="34" rx="6" fill="#0F172A" stroke="#009EE3" strokeWidth="2" />
            <text x={s.x} y={s.y + 2} textAnchor="middle" fill="#38BDF8" fontSize="14" fontWeight="600" fontFamily="JetBrains Mono, monospace">
              {s.label}
            </text>
          </g>
        ))}
        <text x="60" y="668" fill="#94A3B8" fontSize="18" fontFamily="JetBrains Mono, monospace">
          00:20 · 360°-SENSOR-MESH · PERIMETER_COVERAGE: 100 %
        </text>
      </svg>
    );
  }

  if (frame.id === 'frame-02') {
    return (
      <svg
        viewBox="0 0 1280 720"
        className="w-full h-full bg-[#0B192C]"
        role="img"
        aria-label={frame.title}
      >
        <defs>
          <pattern id="grid-02" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1E293B" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="1280" height="720" fill="url(#grid-02)" />
        {/* Ground shaft area */}
        <rect x="160" y="470" width="960" height="140" rx="8" fill="#111F36" stroke="#334155" strokeWidth="2" />
        <ellipse cx="640" cy="540" rx="140" ry="38" fill="#091322" stroke="#009EE3" strokeWidth="2.5" />
        {/* Worker bounding box */}
        <rect x="440" y="150" width="210" height="330" rx="6" fill="rgba(16,185,129,0.08)" stroke="#10B981" strokeWidth="3" />
        <rect x="440" y="114" width="280" height="32" rx="4" fill="#10B981" />
        <text x="452" y="135" fill="#06281E" fontSize="15" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          Helmet | High-Vis Vest | PPE
        </text>
        {/* Stylized silhouette */}
        <circle cx="545" cy="210" r="28" fill="#38BDF8" opacity="0.85" />
        <rect x="505" y="248" width="80" height="115" rx="12" fill="#F59E0B" opacity="0.85" />
        <rect x="515" y="366" width="24" height="90" rx="6" fill="#64748B" />
        <rect x="551" y="366" width="24" height="90" rx="6" fill="#64748B" />
        {/* Fire extinguisher bounding box */}
        <rect x="780" y="290" width="160" height="190" rx="6" fill="rgba(0,158,227,0.1)" stroke="#38BDF8" strokeWidth="3" />
        <rect x="780" y="254" width="250" height="32" rx="4" fill="#009EE3" />
        <text x="792" y="275" fill="#082F49" fontSize="15" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          Fire Extinguisher | Safety EQ
        </text>
        <rect x="835" y="340" width="50" height="115" rx="8" fill="#EF4444" opacity="0.9" />
        <text x="60" y="668" fill="#94A3B8" fontSize="18" fontFamily="JetBrains Mono, monospace">
          00:35 · PSA- &amp; FEUERLÖSCHER-ERKENNUNG · PPE_STATUS: OK
        </text>
      </svg>
    );
  }

  if (frame.id === 'frame-03') {
    return (
      <svg
        viewBox="0 0 1280 720"
        className="w-full h-full bg-[#0B192C]"
        role="img"
        aria-label={frame.title}
      >
        <defs>
          <pattern id="grid-03" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1E293B" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="1280" height="720" fill="url(#grid-03)" />
        {/* Tank Dome */}
        <ellipse cx="640" cy="480" rx="220" ry="70" fill="#0F172A" stroke="#38BDF8" strokeWidth="3" />
        <ellipse cx="640" cy="480" rx="120" ry="38" fill="#07111E" stroke="#10B981" strokeWidth="2" strokeDasharray="6 4" />
        {/* Gas probe line */}
        <line x1="640" y1="210" x2="640" y2="480" stroke="#009EE3" strokeWidth="4" />
        <circle cx="640" cy="480" r="14" fill="#10B981" />
        {/* Probe unit box */}
        <rect x="520" y="130" width="240" height="84" rx="10" fill="#1E293B" stroke="#009EE3" strokeWidth="2.5" />
        <text x="640" y="166" textAnchor="middle" fill="#38BDF8" fontSize="17" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          GAS-FREIMESSUNG
        </text>
        <text x="640" y="194" textAnchor="middle" fill="#10B981" fontSize="15" fontFamily="JetBrains Mono, monospace">
          O2: 20.9% · LEL: 0% · VERIFIED
        </text>
        {/* Entry Lock Badge */}
        <rect x="890" y="160" width="250" height="64" rx="8" fill="#0F172A" stroke="#334155" strokeWidth="2" />
        <text x="1015" y="198" textAnchor="middle" fill="#E2E8F0" fontSize="15" fontFamily="JetBrains Mono, monospace">
          ENTRY_LOCK: FREIGEGEBEN
        </text>
        <text x="60" y="668" fill="#94A3B8" fontSize="18" fontFamily="JetBrains Mono, monospace">
          00:48 · ATMOSPHÄREN-PRÜFUNG VOR TANKEINSTIEG · STEP_01_GAS_CHECK
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 1280 720"
      className="w-full h-full bg-[#0B192C]"
      role="img"
      aria-label={frame.title}
    >
      <defs>
        <pattern id="grid-04" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1E293B" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="1280" height="720" fill="url(#grid-04)" />
      {/* Tablet frame */}
      <rect x="280" y="100" width="720" height="490" rx="20" fill="#0F172A" stroke="#334155" strokeWidth="4" />
      <rect x="310" y="140" width="660" height="410" rx="10" fill="#111C2E" />
      <text x="340" y="182" fill="#38BDF8" fontSize="18" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        EINSATZ-PROTOKOLL · LOKALE SENSOR-EREIGNISSE
      </text>
      {/* Log rows */}
      {[
        { y: 225, status: 'OK', text: '00:20 · 360°-Sensor-Mesh kalibriert (3/3 Einheiten)', color: '#10B981' },
        { y: 295, status: 'OK', text: '00:35 · PSA vollständig & Feuerlöscher am Domschacht', color: '#10B981' },
        { y: 365, status: 'OK', text: '00:48 · Gas-Freimessung vor Einstieg verifiziert', color: '#10B981' },
        { y: 435, status: 'INFO', text: '01:10 · Mängelprüfung & Audit-Log lokal gespeichert', color: '#38BDF8' },
      ].map((row) => (
        <g key={row.text}>
          <rect x="340" y={row.y} width="600" height="52" rx="6" fill="#0B192C" stroke="#1E293B" strokeWidth="1.5" />
          <text x="364" y={row.y + 32} fill={row.color} fontSize="15" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            [{row.status}]
          </text>
          <text x="435" y={row.y + 32} fill="#E2E8F0" fontSize="15" fontFamily="JetBrains Mono, monospace">
            {row.text}
          </text>
        </g>
      ))}
      <text x="60" y="668" fill="#94A3B8" fontSize="18" fontFamily="JetBrains Mono, monospace">
        01:10 · AUDIT_LOG: SYNCED · PRIVACY: 0_BYTE_CLOUD
      </text>
    </svg>
  );
}

export function FrameVisual({ frame, className = '', objectFit = 'cover' }: FrameVisualProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [frame.imageUrl]);

  if (hasError) {
    return (
      <div className={`w-full h-full ${className}`}>
        <SceneSchematic frame={frame} />
      </div>
    );
  }

  return (
    <img
      src={frame.imageUrl}
      alt={frame.title}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full ${objectFit === 'contain' ? 'object-contain' : 'object-cover'} ${className}`}
    />
  );
}
