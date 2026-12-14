import type { LessonDiagramDefinition } from './types';

export const lesson09Diagram: LessonDiagramDefinition = {
  labelZh: 'CONCEPT DIAGRAM · ALD 階梯覆蓋 · RIE 垂直蝕刻 · 銅大馬士革',
  labelEn: 'CONCEPT DIAGRAM · ALD CONFORMAL · RIE ANISOTROPIC · CU DAMASCENE',
  captionZh: '前段靠 ALD 原子層均勻包覆與 RIE 垂直蝕刻雕刻奈米結構，後段則以銅大馬士革填入溝槽與 CMP 磨平，並面對線寬縮小帶來的 RC 延遲挑戰。',
  captionEn: 'FEOL/MEOL rely on self-limiting ALD and anisotropic RIE; BEOL builds copper interconnects via Damascene + CMP while fighting rising RC delay.',
  ariaLabelZh: '薄膜沉積 ALD、各向異性 RIE 蝕刻與銅大馬士革製程示意圖',
  ariaLabelEn: 'ALD deposition, anisotropic RIE etching, and Copper Damascene diagram',
  render: (zh) => (
    <>
      {/* Panel 1: ALD */}
      <g transform="translate(16,12)">
        <rect x="0" y="0" width="166" height="166" rx="10" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="83" y="20" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="800">
          {zh ? '1. ALD 原子層沉積' : '1. ALD Conformal Film'}
        </text>
        <text x="83" y="34" textAnchor="middle" fill="#94a3b8" fontSize="9">
          {zh ? '自限性單原子層包覆' : 'Self-Limiting Monolayer'}
        </text>

        {/* Substrate with deep trench */}
        <path d="M 24 62 L 58 62 L 58 122 L 108 122 L 108 62 L 142 62 L 142 134 L 24 134 Z" fill="#334155" stroke="#64748b" strokeWidth="1.2" />
        {/* Uniform conformal ALD wrap */}
        <path d="M 24 55 L 65 55 L 65 115 L 101 115 L 101 55 L 142 55 L 142 62 L 108 62 L 108 122 L 58 122 L 58 62 L 24 62 Z" fill="rgba(56,189,248,0.45)" stroke="#38bdf8" strokeWidth="1.2" />

        <text x="83" y="153" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">
          {zh ? '階梯覆蓋率 ≈ 100%' : 'Step Coverage ≈ 100%'}
        </text>
      </g>

      {/* Panel 2: RIE */}
      <g transform="translate(197,12)">
        <rect x="0" y="0" width="166" height="166" rx="10" fill="rgba(244,63,94,0.08)" stroke="#fb7185" strokeWidth="1.4" />
        <text x="83" y="20" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="800">
          {zh ? '2. RIE 電漿乾蝕刻' : '2. Anisotropic RIE'}
        </text>
        <text x="83" y="34" textAnchor="middle" fill="#94a3b8" fontSize="9">
          {zh ? '離子垂直轟擊深溝槽' : 'Vertical Ion Bombardment'}
        </text>

        {/* Ion arrows */}
        {[72, 83, 94].map((x) => (
          <g key={x}>
            <line x1={x} y1="44" x2={x} y2="70" stroke="#fb7185" strokeWidth="1.8" />
            <polygon points={`${x},74 ${x - 3.5},67 ${x + 3.5},67`} fill="#fb7185" />
          </g>
        ))}

        {/* Photoresist masks */}
        <rect x="24" y="64" width="38" height="12" rx="2" fill="#f59e0b" />
        <rect x="104" y="64" width="38" height="12" rx="2" fill="#f59e0b" />

        {/* Etched vertical trench */}
        <path d="M 24 76 L 62 76 L 62 126 L 104 126 L 104 76 L 142 76 L 142 134 L 24 134 Z" fill="#334155" stroke="#64748b" strokeWidth="1.2" />
        <text x="83" y="106" textAnchor="middle" fill="#fecdd3" fontSize="9" fontWeight="700">90°</text>

        <text x="83" y="153" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontWeight="700">
          {zh ? '高深寬比 · 無側向掏空' : 'High Aspect · Zero Undercut'}
        </text>
      </g>

      {/* Panel 3: Cu Damascene + CMP */}
      <g transform="translate(378,12)">
        <rect x="0" y="0" width="166" height="166" rx="10" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" strokeWidth="1.4" />
        <text x="83" y="20" textAnchor="middle" fill="#fcd34d" fontSize="11.5" fontWeight="800">
          {zh ? '3. 銅大馬士革 & CMP' : '3. Cu Damascene & CMP'}
        </text>
        <text x="83" y="34" textAnchor="middle" fill="#94a3b8" fontSize="9">
          {zh ? '先刻溝槽 → 填銅 → 磨平' : 'Trench → Fill Cu → Polish'}
        </text>

        {/* Low-k dielectric */}
        <rect x="24" y="68" width="118" height="62" rx="4" fill="rgba(100,116,139,0.28)" stroke="#64748b" strokeWidth="1.2" />
        <text x="41" y="104" textAnchor="middle" fill="#cbd5e1" fontSize="8">Low-k</text>
        <text x="125" y="104" textAnchor="middle" fill="#cbd5e1" fontSize="8">Low-k</text>

        {/* TaN barrier + Copper inlay */}
        <rect x="57" y="68" width="52" height="48" fill="#475569" />
        <rect x="62" y="68" width="42" height="43" fill="#d97706" stroke="#fbbf24" strokeWidth="1.2" />
        <text x="83" y="93" textAnchor="middle" fill="#fef3c7" fontSize="10.5" fontWeight="800">Cu</text>

        {/* CMP Polish Plane */}
        <line x1="18" y1="68" x2="148" y2="68" stroke="#22c55e" strokeWidth="2" strokeDasharray="5 3" />
        <text x="83" y="59" textAnchor="middle" fill="#86efac" fontSize="9" fontWeight="700">CMP Flat Surface</text>

        <text x="83" y="153" textAnchor="middle" fill="#fbbf24" fontSize="9.5" fontWeight="700">
          {zh ? '多層堆疊需抑制 RC 延遲' : 'Multi-Layer · Fight RC Delay'}
        </text>
      </g>
    </>
  ),
};
