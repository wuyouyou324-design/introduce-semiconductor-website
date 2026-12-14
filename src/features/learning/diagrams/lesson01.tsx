import type { LessonDiagramDefinition } from './types';

export const lesson01Diagram: LessonDiagramDefinition = {
  labelZh: 'CONCEPT DIAGRAM · 能帶與能隙比較',
  labelEn: 'CONCEPT DIAGRAM · ENERGY BAND COMPARISON',
  captionZh: '能隙（Eg）決定電子躍遷門檻：導體無能隙、半導體約 1.12 eV 可被調控、絕緣體能隙極寬。',
  captionEn: 'Band gap (Eg) sets the excitation barrier: 0 eV in conductors, tunable ~1.12 eV in silicon, and wide in insulators.',
  ariaLabelZh: '導體、半導體與絕緣體能帶比較圖',
  ariaLabelEn: 'Energy band comparison diagram',
  render: (zh) => (
    <>
      {/* Conductor */}
      <g transform="translate(24,18)">
        <rect x="0" y="18" width="136" height="48" rx="6" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" strokeWidth="1.5" />
        <rect x="0" y="54" width="136" height="54" rx="6" fill="rgba(245,158,11,0.38)" stroke="#f59e0b" strokeWidth="1.5" />
        <text x="68" y="42" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700">{zh ? '導帶 (重疊)' : 'Conduction'}</text>
        <text x="68" y="88" textAnchor="middle" fill="#fef3c7" fontSize="11" fontWeight="700">{zh ? '價帶' : 'Valence'}</text>
        <text x="68" y="132" textAnchor="middle" fill="#fafafa" fontSize="12" fontWeight="700">{zh ? '導體 (Cu)' : 'Conductor (Cu)'}</text>
        <text x="68" y="150" textAnchor="middle" fill="#f59e0b" fontSize="11" fontFamily="monospace">Eg ≈ 0 eV</text>
      </g>

      {/* Semiconductor */}
      <g transform="translate(212,18)">
        <rect x="0" y="12" width="136" height="40" rx="6" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" strokeWidth="1.5" />
        <rect x="0" y="76" width="136" height="40" rx="6" fill="rgba(59,130,246,0.34)" stroke="#60a5fa" strokeWidth="1.5" />
        <line x1="68" y1="74" x2="68" y2="55" stroke="#22c55e" strokeWidth="2" strokeDasharray="3 3" />
        <polygon points="68,52 63,60 73,60" fill="#22c55e" />
        <circle cx="52" cy="96" r="4.5" fill="#93c5fd" />
        <circle cx="68" cy="32" r="4.5" fill="#38bdf8" />
        <circle cx="88" cy="96" r="4.5" fill="none" stroke="#f43f5e" strokeWidth="1.5" />
        <text x="68" y="25" textAnchor="middle" fill="#bae6fd" fontSize="10.5" fontWeight="700">{zh ? '導帶' : 'Conduction'}</text>
        <text x="108" y="68" textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontFamily="monospace">1.12 eV</text>
        <text x="68" y="132" textAnchor="middle" fill="#fafafa" fontSize="12" fontWeight="700">{zh ? '半導體 (Si)' : 'Semiconductor (Si)'}</text>
        <text x="68" y="150" textAnchor="middle" fill="#38bdf8" fontSize="11" fontFamily="monospace">{zh ? '可調控開關' : 'Controllable'}</text>
      </g>

      {/* Insulator */}
      <g transform="translate(400,18)">
        <rect x="0" y="4" width="136" height="28" rx="6" fill="rgba(148,163,184,0.1)" stroke="#64748b" strokeWidth="1.5" />
        <rect x="0" y="92" width="136" height="28" rx="6" fill="rgba(148,163,184,0.28)" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="68" y1="36" x2="68" y2="88" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3" />
        <text x="68" y="65" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">Eg ≈ 9.0 eV</text>
        <text x="68" y="132" textAnchor="middle" fill="#fafafa" fontSize="12" fontWeight="700">{zh ? '絕緣體 (SiO₂)' : 'Insulator (SiO₂)'}</text>
        <text x="68" y="150" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">{zh ? '阻斷電流' : 'Blocked'}</text>
      </g>
    </>
  ),
};
