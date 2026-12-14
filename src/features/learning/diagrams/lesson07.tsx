import type { LessonDiagramDefinition } from './types';

export const lesson07Diagram: LessonDiagramDefinition = {
  labelZh: 'CONCEPT DIAGRAM · 6T SRAM / 1T1C DRAM / 浮閘快閃記憶單元結構對比',
  labelEn: 'CONCEPT DIAGRAM · 6T SRAM VS 1T1C DRAM VS NAND FLASH CELL',
  captionZh: 'SRAM 靠交叉耦合正反器鎖住資料、DRAM 靠電容電荷儲存（需定期刷新）、NAND Flash 則利用量子穿隧將電子鎖在浮閘或電荷捕捉層中。',
  captionEn: '6T SRAM latches data via cross-coupled inverters, 1T1C DRAM stores charge on a leaking capacitor requiring refresh, and NAND Flash traps electrons via quantum tunneling.',
  ariaLabelZh: '6T SRAM、1T1C DRAM 與浮閘快閃記憶單元結構對比圖',
  ariaLabelEn: '6T SRAM, 1T1C DRAM, and Flash memory cell comparison diagram',
  render: (zh) => (
    <>
      {/* Panel 1: 6T SRAM */}
      <g transform="translate(16,12)">
        <rect x="0" y="0" width="166" height="166" rx="10" fill="rgba(34,197,94,0.08)" stroke="#22c55e" strokeWidth="1.4" />
        <text x="83" y="20" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="800">6T SRAM</text>
        <text x="83" y="34" textAnchor="middle" fill="#94a3b8" fontSize="9.5">{zh ? '交叉耦合雙反相器' : 'Cross-Coupled Latch'}</text>

        {/* Bitlines & access */}
        <line x1="22" y1="48" x2="22" y2="124" stroke="#38bdf8" strokeWidth="1.8" />
        <text x="22" y="135" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontFamily="monospace">BL</text>
        <line x1="144" y1="48" x2="144" y2="124" stroke="#38bdf8" strokeWidth="1.8" />
        <text x="144" y="135" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontFamily="monospace">BLB</text>

        {/* Access FETs */}
        <rect x="30" y="74" width="18" height="16" rx="3" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.2" />
        <rect x="118" y="74" width="18" height="16" rx="3" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.2" />
        <line x1="22" y1="82" x2="54" y2="82" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="112" y1="82" x2="144" y2="82" stroke="#94a3b8" strokeWidth="1.5" />

        {/* Bistable inverter pair */}
        <rect x="54" y="54" width="58" height="22" rx="4" fill="rgba(34,197,94,0.22)" stroke="#22c55e" strokeWidth="1.4" />
        <text x="83" y="68.5" textAnchor="middle" fill="#dcfce7" fontSize="9.5" fontWeight="700">INV 1 (2T)</text>
        <rect x="54" y="92" width="58" height="22" rx="4" fill="rgba(34,197,94,0.22)" stroke="#22c55e" strokeWidth="1.4" />
        <text x="83" y="106.5" textAnchor="middle" fill="#dcfce7" fontSize="9.5" fontWeight="700">INV 2 (2T)</text>
        <path d="M 112 65 C 122 65 122 103 112 103" fill="none" stroke="#86efac" strokeWidth="1.4" />
        <path d="M 54 103 C 44 103 44 65 54 65" fill="none" stroke="#86efac" strokeWidth="1.4" />

        <text x="83" y="154" textAnchor="middle" fill="#86efac" fontSize="9.5" fontWeight="700">
          {zh ? '極快 · 免刷新 · 6 顆電晶體' : 'Fastest · Bistable · 6 Transistors'}
        </text>
      </g>

      {/* Panel 2: 1T1C DRAM */}
      <g transform="translate(197,12)">
        <rect x="0" y="0" width="166" height="166" rx="10" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="83" y="20" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="800">1T1C DRAM</text>
        <text x="83" y="34" textAnchor="middle" fill="#94a3b8" fontSize="9.5">{zh ? '1 電晶體 + 1 電容' : '1 Transistor + 1 Capacitor'}</text>

        {/* Wordline */}
        <line x1="56" y1="48" x2="56" y2="70" stroke="#f59e0b" strokeWidth="2" />
        <text x="56" y="45" textAnchor="middle" fill="#fbbf24" fontSize="9" fontFamily="monospace">WL</text>

        {/* Bitline + Access Transistor */}
        <line x1="16" y1="84" x2="40" y2="84" stroke="#38bdf8" strokeWidth="2" />
        <text x="20" y="77" fill="#7dd3fc" fontSize="9" fontFamily="monospace">BL</text>
        <rect x="40" y="70" width="32" height="26" rx="4" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="56" y="86.5" textAnchor="middle" fill="#e0f2fe" fontSize="9.5" fontWeight="700">1T</text>

        {/* Capacitor */}
        <line x1="72" y1="84" x2="108" y2="84" stroke="#e2e8f0" strokeWidth="2" />
        <line x1="108" y1="68" x2="108" y2="100" stroke="#38bdf8" strokeWidth="3" />
        <line x1="118" y1="68" x2="118" y2="100" stroke="#94a3b8" strokeWidth="3" />
        <line x1="118" y1="84" x2="142" y2="84" stroke="#94a3b8" strokeWidth="2" />
        <text x="113" y="60" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">Cs (Q)</text>

        {/* Leakage arrow */}
        <path d="M 102 104 Q 102 122 124 124" fill="none" stroke="#fb7185" strokeWidth="1.6" strokeDasharray="3 2" />
        <text x="86" y="135" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontWeight="700">
          {zh ? '電容漏電 → 64ms 刷新' : 'Leakage → 64ms Refresh'}
        </text>

        <text x="83" y="154" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">
          {zh ? '高密度 · 揮發性主記憶體' : 'High Density · Volatile Main'}
        </text>
      </g>

      {/* Panel 3: NAND Flash */}
      <g transform="translate(378,12)">
        <rect x="0" y="0" width="166" height="166" rx="10" fill="rgba(167,139,250,0.08)" stroke="#a78bfa" strokeWidth="1.4" />
        <text x="83" y="20" textAnchor="middle" fill="#c4b5fd" fontSize="11.5" fontWeight="800">NAND Flash</text>
        <text x="83" y="34" textAnchor="middle" fill="#94a3b8" fontSize="9.5">{zh ? '電荷捕捉 / 浮閘單元' : 'Charge Trap / Floating Gate'}</text>

        {/* Control Gate */}
        <rect x="34" y="44" width="98" height="16" rx="3" fill="#6d28d9" stroke="#c4b5fd" strokeWidth="1.2" />
        <text x="83" y="55.5" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700">Control Gate</text>

        {/* Blocking Oxide */}
        <rect x="34" y="61" width="98" height="8" fill="rgba(250,204,21,0.22)" stroke="#facc15" strokeWidth="0.9" />

        {/* Charge Trap / Floating Gate */}
        <rect x="34" y="70" width="98" height="22" rx="3" fill="rgba(167,139,250,0.28)" stroke="#a78bfa" strokeWidth="1.4" />
        <text x="64" y="84" textAnchor="middle" fill="#ede9fe" fontSize="9" fontWeight="700">e⁻ e⁻ e⁻</text>
        <text x="108" y="84" textAnchor="middle" fill="#ddd6fe" fontSize="8.5">{zh ? '捕捉層' : 'Trap'}</text>

        {/* Tunnel Oxide */}
        <rect x="34" y="93" width="98" height="8" fill="rgba(250,204,21,0.32)" stroke="#facc15" strokeWidth="0.9" />

        {/* Substrate + S/D */}
        <rect x="24" y="102" width="118" height="24" rx="4" fill="rgba(51,65,85,0.55)" stroke="#64748b" strokeWidth="1.2" />
        <text x="40" y="117" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontWeight="700">N⁺</text>
        <text x="126" y="117" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontWeight="700">N⁺</text>
        <line x1="83" y1="108" x2="83" y2="88" stroke="#22c55e" strokeWidth="1.8" strokeDasharray="2 2" />
        <polygon points="83,85 79,91 87,91" fill="#22c55e" />

        <text x="83" y="138" textAnchor="middle" fill="#86efac" fontSize="9" fontWeight="700">
          {zh ? 'FN 量子穿隧寫入/抹除' : 'FN Quantum Tunneling'}
        </text>
        <text x="83" y="154" textAnchor="middle" fill="#c4b5fd" fontSize="9.5" fontWeight="700">
          {zh ? '斷電不流失 · 3D 堆疊' : 'Non-Volatile · 3D Stacked'}
        </text>
      </g>
    </>
  ),
};
