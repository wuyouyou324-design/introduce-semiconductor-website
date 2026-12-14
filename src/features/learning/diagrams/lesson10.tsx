import type { LessonDiagramDefinition } from './types';

export const lesson10Diagram: LessonDiagramDefinition = {
  labelZh: 'CONCEPT DIAGRAM · 單一大晶片光罩極限 vs 2.5D CoWoS + Chiplet 架構',
  labelEn: 'CONCEPT DIAGRAM · MONOLITHIC RETICLE LIMIT VS 2.5D COWOS + CHIPLET',
  captionZh: '單一大晶片面積受限於 ~858 mm² 光罩極限且良率隨面積驟降；2.5D CoWoS 把拆小的高良率 Chiplet 與 HBM 記憶體並排在矽中介層上，同時突破面積與頻寬瓶頸。',
  captionEn: 'Monolithic dies hit the ~858 mm² reticle ceiling with plunging yield. 2.5D CoWoS integrates smaller high-yield chiplets and stacked HBM onto a silicon interposer.',
  ariaLabelZh: '單一大晶片光罩極限與 2.5D CoWoS 先進封裝 Chiplet 對比圖',
  ariaLabelEn: 'Monolithic die reticle limit vs 2.5D CoWoS Chiplet packaging diagram',
  render: (zh) => (
    <>
      {/* Left: Monolithic Die */}
      <g transform="translate(20,10)">
        <rect x="0" y="0" width="240" height="170" rx="12" fill="rgba(244,63,94,0.08)" stroke="#fb7185" strokeWidth="1.4" />
        <text x="120" y="20" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="800">
          {zh ? '單一大晶片 (Monolithic)' : 'Monolithic Giant Die'}
        </text>

        {/* Reticle boundary */}
        <rect x="38" y="32" width="164" height="96" rx="6" fill="none" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="120" y="43" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
          Reticle Limit ~858 mm²
        </text>

        {/* Giant Die */}
        <rect x="48" y="48" width="144" height="72" rx="6" fill="rgba(244,63,94,0.2)" stroke="#fb7185" strokeWidth="1.6" />
        <text x="120" y="80" textAnchor="middle" fill="#fecdd3" fontSize="10.5" fontWeight="700">
          ~800 mm² GPU SoC
        </text>
        <text x="120" y="96" textAnchor="middle" fill="#fda4af" fontSize="9">
          {zh ? '一處致命缺陷 = 整顆報廢' : '1 Defect = Whole Die Lost'}
        </text>

        {/* Defect markers */}
        <circle cx="78" cy="64" r="5" fill="#ef4444" />
        <text x="78" y="67.5" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="800">✕</text>
        <circle cx="164" cy="104" r="5" fill="#ef4444" />
        <text x="164" y="107.5" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="800">✕</text>

        <text x="120" y="146" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700">
          {zh ? '良率驟降 · 單顆裸晶極昂貴' : 'Low Yield · High Cost per Die'}
        </text>
        <text x="120" y="160" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
          Murphy Yield ≈ 35–45%
        </text>
      </g>

      {/* Right: 2.5D CoWoS + Chiplet */}
      <g transform="translate(280,10)">
        <rect x="0" y="0" width="260" height="170" rx="12" fill="rgba(34,197,94,0.08)" stroke="#22c55e" strokeWidth="1.4" />
        <text x="130" y="20" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="800">
          {zh ? '2.5D CoWoS + Chiplet 架構' : '2.5D CoWoS + Chiplet'}
        </text>

        {/* Top Chiplets + HBM */}
        <rect x="20" y="42" width="44" height="44" rx="4" fill="rgba(167,139,250,0.28)" stroke="#a78bfa" strokeWidth="1.4" />
        <text x="42" y="62" textAnchor="middle" fill="#ede9fe" fontSize="9.5" fontWeight="800">HBM</text>
        <text x="42" y="75" textAnchor="middle" fill="#c4b5fd" fontSize="8">3D Stack</text>

        <rect x="74" y="46" width="50" height="40" rx="4" fill="rgba(56,189,248,0.26)" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="99" y="64" textAnchor="middle" fill="#e0f2fe" fontSize="9" fontWeight="800">Chiplet 1</text>
        <text x="99" y="77" textAnchor="middle" fill="#7dd3fc" fontSize="8">3nm</text>

        <rect x="132" y="46" width="50" height="40" rx="4" fill="rgba(56,189,248,0.26)" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="157" y="64" textAnchor="middle" fill="#e0f2fe" fontSize="9" fontWeight="800">Chiplet 2</text>
        <text x="157" y="77" textAnchor="middle" fill="#7dd3fc" fontSize="8">3nm</text>

        <rect x="192" y="42" width="48" height="44" rx="4" fill="rgba(245,158,11,0.24)" stroke="#f59e0b" strokeWidth="1.4" />
        <text x="216" y="62" textAnchor="middle" fill="#fef3c7" fontSize="9" fontWeight="800">I/O Die</text>
        <text x="216" y="75" textAnchor="middle" fill="#fde68a" fontSize="8">6nm/12nm</text>

        {/* Micro-bumps */}
        <line x1="26" y1="90" x2="234" y2="90" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="3 4" />

        {/* Silicon Interposer */}
        <rect x="16" y="94" width="228" height="18" rx="3" fill="rgba(34,197,94,0.28)" stroke="#22c55e" strokeWidth="1.4" />
        <text x="130" y="106.5" textAnchor="middle" fill="#dcfce7" fontSize="9.5" fontWeight="700">
          {zh ? '矽中介層 (Silicon Interposer · 高密度互連)' : 'Silicon Interposer (Ultra-Dense Routing)'}
        </text>

        {/* Package Substrate */}
        <rect x="16" y="118" width="228" height="16" rx="3" fill="rgba(51,65,85,0.65)" stroke="#64748b" strokeWidth="1.2" />
        <text x="130" y="129" textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontWeight="600">
          {zh ? '封裝載板 (Package Substrate)' : 'Package Substrate'}
        </text>

        <text x="130" y="152" textAnchor="middle" fill="#86efac" fontSize="10" fontWeight="700">
          {zh ? '突破光罩上限 · 異質整合高良率' : 'Breaks Reticle Limit · High Yield'}
        </text>
      </g>
    </>
  ),
};
