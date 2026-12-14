import type { LessonDiagramDefinition } from './types';

export const lesson02Diagram: LessonDiagramDefinition = {
  labelZh: 'CONCEPT DIAGRAM · 矽晶體共價鍵晶格',
  labelEn: 'CONCEPT DIAGRAM · SILICON COVALENT LATTICE',
  captionZh: '每個矽原子（Si）提供 4 個價電子，與鄰近 4 個矽原子各共享一對電子形成穩定八隅體。',
  captionEn: 'Each silicon atom shares its 4 valence electrons with 4 neighbors to lock into a stable tetrahedral crystal.',
  ariaLabelZh: '矽晶體四價共價鍵示意圖',
  ariaLabelEn: 'Silicon covalent bond lattice diagram',
  render: (zh) => (
    <>
      <line x1="280" y1="95" x2="280" y2="30" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
      <line x1="280" y1="95" x2="280" y2="160" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
      <line x1="280" y1="95" x2="170" y2="95" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
      <line x1="280" y1="95" x2="390" y2="95" stroke="#475569" strokeWidth="8" strokeLinecap="round" />

      {[
        [274, 62], [286, 62],
        [274, 128], [286, 128],
        [225, 89], [225, 101],
        [335, 89], [335, 101],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="4.2" fill="#38bdf8" />
      ))}

      {[
        [280, 26],
        [280, 164],
        [160, 95],
        [400, 95],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="18" fill="#1e293b" stroke="#60a5fa" strokeWidth="2" />
          <text x={cx} y={cy + 4} textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700">Si</text>
        </g>
      ))}

      <circle cx="280" cy="95" r="24" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="2.5" />
      <text x="280" y="100" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">Si</text>

      <text x="488" y="75" textAnchor="middle" fill="#93c5fd" fontSize="11.5" fontWeight="700">{zh ? '共用電子對' : 'Shared Pair'}</text>
      <text x="488" y="95" textAnchor="middle" fill="#94a3b8" fontSize="10.5">{zh ? '4 個共價鍵' : '4 Covalent Bonds'}</text>
      <text x="488" y="114" textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontFamily="monospace">8 e⁻ Octet</text>
    </>
  ),
};
