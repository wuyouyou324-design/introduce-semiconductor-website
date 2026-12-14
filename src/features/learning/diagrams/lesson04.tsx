import type { LessonDiagramDefinition } from './types';

export const lesson04Diagram: LessonDiagramDefinition = {
  labelZh: 'CONCEPT DIAGRAM · PN 接面與耗盡區',
  labelEn: 'CONCEPT DIAGRAM · PN JUNCTION & DEPLETION REGION',
  captionZh: 'P/N 交界形成內建電場與耗盡區，順向偏壓縮窄阻障導通、逆向偏壓加寬阻斷電流。',
  captionEn: 'Diffusion leaves fixed ions forming a built-in barrier: forward bias narrows it, reverse bias widens it.',
  ariaLabelZh: 'PN接面與耗盡區示意圖',
  ariaLabelEn: 'PN junction and depletion region diagram',
  render: (zh) => (
    <>
      <rect x="44" y="34" width="180" height="96" rx="8" fill="rgba(244,63,94,0.16)" stroke="#fb7185" strokeWidth="1.5" />
      <rect x="224" y="34" width="112" height="96" fill="rgba(148,163,184,0.14)" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3" />
      <rect x="336" y="34" width="180" height="96" rx="8" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth="1.5" />

      <text x="134" y="58" textAnchor="middle" fill="#fda4af" fontSize="13" fontWeight="700">P-Type (h⁺)</text>
      <text x="280" y="56" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">{zh ? '耗盡區' : 'Depletion'}</text>
      <text x="426" y="58" textAnchor="middle" fill="#7dd3fc" fontSize="13" fontWeight="700">N-Type (e⁻)</text>

      {[80, 115, 150, 185].map((x) => (
        <circle key={x} cx={x} cy="90" r="6" fill="none" stroke="#fb7185" strokeWidth="2" />
      ))}
      <text x="250" y="92" textAnchor="middle" fill="#fda4af" fontSize="14" fontWeight="700">⊖ ⊖</text>
      <text x="310" y="92" textAnchor="middle" fill="#7dd3fc" fontSize="14" fontWeight="700">⊕ ⊕</text>
      {[375, 410, 445, 480].map((x) => (
        <circle key={x} cx={x} cy="90" r="5.5" fill="#38bdf8" />
      ))}

      <line x1="316" y1="112" x2="244" y2="112" stroke="#f59e0b" strokeWidth="2" />
      <polygon points="240,112 249,107 249,117" fill="#f59e0b" />
      <text x="280" y="160" textAnchor="middle" fill="#fbbf24" fontSize="11.5" fontWeight="600">
        {zh ? '內建電場阻擋擴散 · 順偏導通 / 逆偏阻斷' : 'Built-in field blocks diffusion · Forward ON / Reverse OFF'}
      </text>
    </>
  ),
};
