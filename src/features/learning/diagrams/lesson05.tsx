import type { LessonDiagramDefinition } from './types';

export const lesson05Diagram: LessonDiagramDefinition = {
  labelZh: 'CONCEPT DIAGRAM · MOSFET 電場控制通道',
  labelEn: 'CONCEPT DIAGRAM · MOSFET FIELD-CONTROLLED CHANNEL',
  captionZh: '閘極（Gate）透過 SiO₂ 絕緣層施加電場，吸出反轉電子通道連接 Source 與 Drain。',
  captionEn: 'Gate voltage across thin SiO₂ induces an inversion channel linking Source and Drain without DC gate current.',
  ariaLabelZh: 'MOSFET 結構與通道形成示意圖',
  ariaLabelEn: 'MOSFET cross-section diagram',
  render: (zh) => (
    <>
      <rect x="70" y="82" width="420" height="84" rx="8" fill="rgba(51,65,85,0.45)" stroke="#64748b" strokeWidth="1.5" />
      <text x="280" y="148" textAnchor="middle" fill="#94a3b8" fontSize="11.5" fontWeight="600">
        {zh ? 'P 型矽基底 (P-Substrate / Body)' : 'P-Type Silicon Substrate (Body)'}
      </text>

      <rect x="90" y="82" width="96" height="44" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" strokeWidth="1.5" />
      <text x="138" y="109" textAnchor="middle" fill="#e0f2fe" fontSize="12" fontWeight="700">Source (N⁺)</text>

      <rect x="374" y="82" width="96" height="44" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" strokeWidth="1.5" />
      <text x="422" y="109" textAnchor="middle" fill="#e0f2fe" fontSize="12" fontWeight="700">Drain (N⁺)</text>

      <rect x="186" y="83" width="188" height="16" fill="rgba(34,197,94,0.35)" stroke="#22c55e" strokeWidth="1.2" strokeDasharray="4 2" />
      <text x="280" y="94.5" textAnchor="middle" fill="#86efac" fontSize="10" fontWeight="700">
        {zh ? '電場感應通道 (e⁻ Channel)' : 'Induced e⁻ Channel'}
      </text>

      <rect x="186" y="64" width="188" height="16" fill="rgba(250,204,21,0.25)" stroke="#facc15" strokeWidth="1.2" />
      <text x="280" y="75" textAnchor="middle" fill="#fef08a" fontSize="9.5" fontWeight="700">SiO₂ {zh ? '絕緣氧化層' : 'Gate Oxide'}</text>

      <rect x="206" y="34" width="148" height="28" rx="5" fill="#2563eb" stroke="#93c5fd" strokeWidth="1.5" />
      <text x="280" y="52" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">Gate (Vg &gt; Vth)</text>

      <line x1="138" y1="82" x2="138" y2="26" stroke="#94a3b8" strokeWidth="2" />
      <line x1="280" y1="34" x2="280" y2="14" stroke="#60a5fa" strokeWidth="2" />
      <line x1="422" y1="82" x2="422" y2="26" stroke="#94a3b8" strokeWidth="2" />
    </>
  ),
};
