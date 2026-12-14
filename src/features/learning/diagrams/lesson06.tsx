import type { LessonDiagramDefinition } from './types';

export const lesson06Diagram: LessonDiagramDefinition = {
  labelZh: 'CONCEPT DIAGRAM · CMOS NAND 與 NOR 電晶體拓撲對比',
  labelEn: 'CONCEPT DIAGRAM · CMOS NAND VS NOR TOPOLOGY',
  captionZh: 'NAND 採用「PMOS 並聯上拉 + NMOS 串聯下拉」，NOR 則對偶反轉為「PMOS 串聯 + NMOS 並聯」——僅需 4 顆電晶體即可實現。',
  captionEn: 'NAND pairs parallel PMOS pull-up with series NMOS pull-down; NOR flips the duality to series PMOS and parallel NMOS—each using just 4 transistors.',
  ariaLabelZh: 'CMOS NAND 與 NOR 電晶體拓撲對比圖',
  ariaLabelEn: 'CMOS NAND and NOR transistor topology comparison diagram',
  render: (zh) => (
    <>
      {/* Left: 2-Input CMOS NAND */}
      <g transform="translate(20,10)">
        <rect x="0" y="0" width="248" height="170" rx="12" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="124" y="20" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="800">
          {zh ? '2 輸入 CMOS NAND (4T)' : '2-Input CMOS NAND (4T)'}
        </text>

        {/* VDD rail */}
        <line x1="68" y1="34" x2="180" y2="34" stroke="#fb7185" strokeWidth="2.5" />
        <text x="124" y="30" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontWeight="700">VDD</text>

        {/* Parallel PMOS */}
        <line x1="88" y1="34" x2="88" y2="44" stroke="#fb7185" strokeWidth="1.8" />
        <line x1="160" y1="34" x2="160" y2="44" stroke="#fb7185" strokeWidth="1.8" />
        <rect x="64" y="44" width="48" height="22" rx="5" fill="rgba(244,63,94,0.22)" stroke="#fb7185" strokeWidth="1.4" />
        <text x="88" y="58.5" textAnchor="middle" fill="#fecdd3" fontSize="10" fontWeight="700">PMOS A</text>
        <rect x="136" y="44" width="48" height="22" rx="5" fill="rgba(244,63,94,0.22)" stroke="#fb7185" strokeWidth="1.4" />
        <text x="160" y="58.5" textAnchor="middle" fill="#fecdd3" fontSize="10" fontWeight="700">PMOS B</text>
        <line x1="88" y1="66" x2="88" y2="78" stroke="#fb7185" strokeWidth="1.8" />
        <line x1="160" y1="66" x2="160" y2="78" stroke="#fb7185" strokeWidth="1.8" />
        <line x1="88" y1="78" x2="160" y2="78" stroke="#e2e8f0" strokeWidth="2" />

        {/* Output node */}
        <line x1="124" y1="78" x2="124" y2="92" stroke="#e2e8f0" strokeWidth="2" />
        <line x1="124" y1="84" x2="198" y2="84" stroke="#22c55e" strokeWidth="2" />
        <circle cx="124" cy="84" r="3.5" fill="#22c55e" />
        <text x="203" y="88" fill="#86efac" fontSize="10.5" fontWeight="800" fontFamily="monospace">Y=¬(A·B)</text>

        {/* Series NMOS */}
        <rect x="96" y="92" width="56" height="20" rx="5" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="124" y="105.5" textAnchor="middle" fill="#e0f2fe" fontSize="10" fontWeight="700">NMOS A</text>
        <line x1="124" y1="112" x2="124" y2="119" stroke="#38bdf8" strokeWidth="1.8" />
        <rect x="96" y="119" width="56" height="20" rx="5" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="124" y="132.5" textAnchor="middle" fill="#e0f2fe" fontSize="10" fontWeight="700">NMOS B</text>
        <line x1="124" y1="139" x2="124" y2="147" stroke="#94a3b8" strokeWidth="1.8" />
        <line x1="100" y1="147" x2="148" y2="147" stroke="#94a3b8" strokeWidth="2.2" />
        <text x="164" y="150" fill="#94a3b8" fontSize="9.5" fontWeight="700">GND</text>

        <text x="124" y="163" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="600">
          {zh ? 'PMOS 並聯上拉 · NMOS 串聯下拉' : 'Parallel PMOS · Series NMOS'}
        </text>
      </g>

      {/* Right: 2-Input CMOS NOR */}
      <g transform="translate(292,10)">
        <rect x="0" y="0" width="248" height="170" rx="12" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" strokeWidth="1.4" />
        <text x="124" y="20" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="800">
          {zh ? '2 輸入 CMOS NOR (4T)' : '2-Input CMOS NOR (4T)'}
        </text>

        {/* VDD rail */}
        <line x1="88" y1="34" x2="160" y2="34" stroke="#fb7185" strokeWidth="2.5" />
        <text x="124" y="30" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontWeight="700">VDD</text>

        {/* Series PMOS */}
        <line x1="124" y1="34" x2="124" y2="40" stroke="#fb7185" strokeWidth="1.8" />
        <rect x="96" y="40" width="56" height="20" rx="5" fill="rgba(244,63,94,0.22)" stroke="#fb7185" strokeWidth="1.4" />
        <text x="124" y="53.5" textAnchor="middle" fill="#fecdd3" fontSize="10" fontWeight="700">PMOS A</text>
        <line x1="124" y1="60" x2="124" y2="66" stroke="#fb7185" strokeWidth="1.8" />
        <rect x="96" y="66" width="56" height="20" rx="5" fill="rgba(244,63,94,0.22)" stroke="#fb7185" strokeWidth="1.4" />
        <text x="124" y="79.5" textAnchor="middle" fill="#fecdd3" fontSize="10" fontWeight="700">PMOS B</text>

        {/* Output node */}
        <line x1="124" y1="86" x2="124" y2="100" stroke="#e2e8f0" strokeWidth="2" />
        <line x1="124" y1="93" x2="194" y2="93" stroke="#22c55e" strokeWidth="2" />
        <circle cx="124" cy="93" r="3.5" fill="#22c55e" />
        <text x="198" y="97" fill="#86efac" fontSize="10.5" fontWeight="800" fontFamily="monospace">Y=¬(A+B)</text>

        {/* Parallel NMOS */}
        <line x1="88" y1="100" x2="160" y2="100" stroke="#e2e8f0" strokeWidth="2" />
        <line x1="88" y1="100" x2="88" y2="112" stroke="#38bdf8" strokeWidth="1.8" />
        <line x1="160" y1="100" x2="160" y2="112" stroke="#38bdf8" strokeWidth="1.8" />
        <rect x="64" y="112" width="48" height="22" rx="5" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="88" y="126.5" textAnchor="middle" fill="#e0f2fe" fontSize="10" fontWeight="700">NMOS A</text>
        <rect x="136" y="112" width="48" height="22" rx="5" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="160" y="126.5" textAnchor="middle" fill="#e0f2fe" fontSize="10" fontWeight="700">NMOS B</text>
        <line x1="88" y1="134" x2="88" y2="147" stroke="#94a3b8" strokeWidth="1.8" />
        <line x1="160" y1="134" x2="160" y2="147" stroke="#94a3b8" strokeWidth="1.8" />
        <line x1="76" y1="147" x2="172" y2="147" stroke="#94a3b8" strokeWidth="2.2" />
        <text x="184" y="150" fill="#94a3b8" fontSize="9.5" fontWeight="700">GND</text>

        <text x="124" y="163" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">
          {zh ? 'PMOS 串聯上拉 · NMOS 並聯下拉' : 'Series PMOS · Parallel NMOS'}
        </text>
      </g>
    </>
  ),
};
