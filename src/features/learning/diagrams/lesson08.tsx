import type { LessonDiagramDefinition } from './types';

export const lesson08Diagram: LessonDiagramDefinition = {
  labelZh: 'CONCEPT DIAGRAM · DUV 浸潤式微影 vs EUV 全反射布拉格光學',
  labelEn: 'CONCEPT DIAGRAM · 193nm IMMERSION DUV VS 13.5nm EUV OPTICS',
  captionZh: '193nm DUV 可穿透玻璃透鏡並藉純水提升 NA 至 1.35；13.5nm EUV 會被空氣與玻璃吸收，必須在真空中使用 Mo/Si 多層膜全反射鏡縮小成像。',
  captionEn: '193nm DUV refracts through glass lenses and pure water (NA 1.35), while 13.5nm EUV is absorbed by air and glass, requiring vacuum and Mo/Si Bragg mirrors.',
  ariaLabelZh: 'DUV 穿透式浸潤微影與 EUV 全反射布拉格光學路徑對比圖',
  ariaLabelEn: 'DUV immersion refractive vs EUV reflective Bragg optics diagram',
  render: (zh) => (
    <>
      {/* Left: 193nm Immersion DUV */}
      <g transform="translate(20,10)">
        <rect x="0" y="0" width="248" height="170" rx="12" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="124" y="20" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="800">
          {zh ? '193nm DUV 浸潤式微影' : '193nm Immersion DUV'}
        </text>

        {/* Source & Reticle */}
        <rect x="74" y="30" width="100" height="16" rx="4" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="124" y="41.5" textAnchor="middle" fill="#e0f2fe" fontSize="9.5" fontWeight="700">ArF Laser (λ = 193 nm)</text>

        <line x1="58" y1="56" x2="190" y2="56" stroke="#e2e8f0" strokeWidth="3" strokeDasharray="10 4" />
        <text x="210" y="59" fill="#94a3b8" fontSize="8.5">{zh ? '光罩' : 'Mask'}</text>

        {/* Refractive Glass Lens */}
        <ellipse cx="124" cy="84" rx="54" ry="13" fill="rgba(96,165,250,0.26)" stroke="#60a5fa" strokeWidth="1.5" />
        <text x="124" y="87.5" textAnchor="middle" fill="#dbeafe" fontSize="9.5" fontWeight="700">
          {zh ? '穿透式玻璃透鏡組' : 'Refractive Glass Lens'}
        </text>

        {/* Light rays */}
        <polygon points="82,46 166,46 140,116 108,116" fill="rgba(56,189,248,0.14)" />

        {/* Water Immersion */}
        <rect x="86" y="105" width="76" height="16" rx="3" fill="rgba(14,165,233,0.35)" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="124" y="116" textAnchor="middle" fill="#e0f2fe" fontSize="9" fontWeight="700">H₂O (n = 1.44)</text>

        {/* Wafer */}
        <rect x="52" y="123" width="144" height="12" rx="3" fill="#334155" stroke="#94a3b8" strokeWidth="1.2" />
        <text x="124" y="132" textAnchor="middle" fill="#f8fafc" fontSize="8.5" fontWeight="700">Wafer</text>

        <text x="124" y="156" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700" fontFamily="monospace">
          NA = 1.35 · {zh ? '需多重曝光' : 'Multi-Patterning'}
        </text>
      </g>

      {/* Right: 13.5nm EUV */}
      <g transform="translate(292,10)">
        <rect x="0" y="0" width="248" height="170" rx="12" fill="rgba(167,139,250,0.08)" stroke="#a78bfa" strokeWidth="1.4" />
        <text x="124" y="20" textAnchor="middle" fill="#c4b5fd" fontSize="11.5" fontWeight="800">
          {zh ? '13.5nm EUV 全反射真空光學' : '13.5nm EUV Reflective Vacuum'}
        </text>

        {/* Vacuum dashed inner box */}
        <rect x="14" y="28" width="220" height="108" rx="8" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="4 3" />
        <text x="24" y="40" fill="#94a3b8" fontSize="8.5" fontWeight="700">{zh ? '極高真空 (Vacuum)' : 'Ultra-High Vacuum'}</text>

        {/* Sn Plasma source */}
        <circle cx="46" cy="72" r="13" fill="rgba(245,158,11,0.3)" stroke="#f59e0b" strokeWidth="1.5" />
        <text x="46" y="75.5" textAnchor="middle" fill="#fde68a" fontSize="9" fontWeight="800">Sn</text>

        {/* Reflective Mask (top) */}
        <rect x="90" y="36" width="66" height="10" rx="2" fill="#4c1d95" stroke="#c4b5fd" strokeWidth="1.4" />
        <text x="176" y="44" fill="#ddd6fe" fontSize="8.5" fontWeight="700">{zh ? '反射光罩' : 'Reflective Mask'}</text>

        {/* Bragg Mirror 1 & 2 */}
        <rect x="88" y="96" width="46" height="9" rx="2" fill="#312e81" stroke="#818cf8" strokeWidth="1.4" />
        <rect x="158" y="64" width="46" height="9" rx="2" fill="#312e81" stroke="#818cf8" strokeWidth="1.4" />
        <text x="186" y="86" textAnchor="middle" fill="#a5b4fc" fontSize="8">Mo/Si Bragg</text>

        {/* Reflective Ray Path */}
        <polyline
          points="56,64 118,46 111,96 176,73 140,122"
          fill="none"
          stroke="#c084fc"
          strokeWidth="2"
          strokeDasharray="4 2"
        />
        <polygon points="139,124 146,118 137,115" fill="#c084fc" />

        {/* Wafer */}
        <rect x="74" y="123" width="120" height="11" rx="3" fill="#334155" stroke="#94a3b8" strokeWidth="1.2" />
        <text x="134" y="131.5" textAnchor="middle" fill="#f8fafc" fontSize="8.5" fontWeight="700">Wafer</text>

        <text x="124" y="156" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="700" fontFamily="monospace">
          CD = k₁·λ/NA · NA 0.33 → 0.55
        </text>
      </g>
    </>
  ),
};
