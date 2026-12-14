import type { LessonDiagramDefinition } from './types';

export const lesson03Diagram: LessonDiagramDefinition = {
  labelZh: 'CONCEPT DIAGRAM · N 型與 P 型摻雜對比',
  labelEn: 'CONCEPT DIAGRAM · N-TYPE VS P-TYPE DOPING',
  captionZh: '摻入五價磷（P）產生多餘自由電子（N 型）；摻入三價硼（B）留下電洞空位（P 型）。',
  captionEn: 'Group V phosphorus donates free electrons (N-type); Group III boron introduces mobile holes (P-type).',
  ariaLabelZh: 'N型與P型摻雜載子示意圖',
  ariaLabelEn: 'N-type and P-type doping diagram',
  render: (zh) => (
    <>
      <g transform="translate(28,16)">
        <rect x="0" y="0" width="236" height="156" rx="12" fill="rgba(37,99,235,0.12)" stroke="#3b82f6" strokeWidth="1.5" />
        <text x="118" y="26" textAnchor="middle" fill="#93c5fd" fontSize="12.5" fontWeight="700">
          {zh ? 'N 型半導體（摻入 5 價磷 P）' : 'N-Type (Group V Phosphorus)'}
        </text>
        <circle cx="118" cy="84" r="21" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="2" />
        <text x="118" y="89" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">P⁺</text>
        <circle cx="52" cy="84" r="14" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
        <text x="52" y="88" textAnchor="middle" fill="#cbd5e1" fontSize="11">Si</text>
        <circle cx="184" cy="84" r="14" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
        <text x="184" y="88" textAnchor="middle" fill="#cbd5e1" fontSize="11">Si</text>
        <circle cx="158" cy="50" r="8" fill="#38bdf8" />
        <text x="158" y="53.5" textAnchor="middle" fill="#09090b" fontSize="10" fontWeight="800">e⁻</text>
        <text x="118" y="136" textAnchor="middle" fill="#38bdf8" fontSize="11.5" fontWeight="600">
          {zh ? '多出第 5 顆自由電子（負載子）' : 'Extra 5th free electron (- carrier)'}
        </text>
      </g>

      <g transform="translate(296,16)">
        <rect x="0" y="0" width="236" height="156" rx="12" fill="rgba(244,63,94,0.12)" stroke="#f43f5e" strokeWidth="1.5" />
        <text x="118" y="26" textAnchor="middle" fill="#fda4af" fontSize="12.5" fontWeight="700">
          {zh ? 'P 型半導體（摻入 3 價硼 B）' : 'P-Type (Group III Boron)'}
        </text>
        <circle cx="118" cy="84" r="21" fill="#be123c" stroke="#fb7185" strokeWidth="2" />
        <text x="118" y="89" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">B⁻</text>
        <circle cx="52" cy="84" r="14" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
        <text x="52" y="88" textAnchor="middle" fill="#cbd5e1" fontSize="11">Si</text>
        <circle cx="184" cy="84" r="14" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
        <text x="184" y="88" textAnchor="middle" fill="#cbd5e1" fontSize="11">Si</text>
        <circle cx="158" cy="50" r="8" fill="none" stroke="#fb7185" strokeWidth="2" strokeDasharray="3 2" />
        <text x="158" y="53.5" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="800">h⁺</text>
        <text x="118" y="136" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="600">
          {zh ? '缺少電子留下電洞（正載子）' : 'Missing bond forms a hole (+ carrier)'}
        </text>
      </g>
    </>
  ),
};
