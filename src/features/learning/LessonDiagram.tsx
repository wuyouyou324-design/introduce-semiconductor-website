import type { Language } from '../../data/translations';
import styles from './LessonDiagram.module.css';

interface LessonDiagramProps {
  articleId: string;
  language: Language;
}

export function LessonDiagram({ articleId, language }: LessonDiagramProps) {
  const zh = language === 'zh';

  const meta: Record<string, { labelZh: string; labelEn: string; captionZh: string; captionEn: string }> = {
    '01': {
      labelZh: 'CONCEPT DIAGRAM · 能帶與能隙比較',
      labelEn: 'CONCEPT DIAGRAM · ENERGY BAND COMPARISON',
      captionZh: '能隙（Eg）決定電子躍遷門檻：導體無能隙、半導體約 1.12 eV 可被調控、絕緣體能隙極寬。',
      captionEn: 'Band gap (Eg) sets the excitation barrier: 0 eV in conductors, tunable ~1.12 eV in silicon, and wide in insulators.',
    },
    '02': {
      labelZh: 'CONCEPT DIAGRAM · 矽晶體共價鍵晶格',
      labelEn: 'CONCEPT DIAGRAM · SILICON COVALENT LATTICE',
      captionZh: '每個矽原子（Si）提供 4 個價電子，與鄰近 4 個矽原子各共享一對電子形成穩定八隅體。',
      captionEn: 'Each silicon atom shares its 4 valence electrons with 4 neighbors to lock into a stable tetrahedral crystal.',
    },
    '03': {
      labelZh: 'CONCEPT DIAGRAM · N 型與 P 型摻雜對比',
      labelEn: 'CONCEPT DIAGRAM · N-TYPE VS P-TYPE DOPING',
      captionZh: '摻入五價磷（P）產生多餘自由電子（N 型）；摻入三價硼（B）留下電洞空位（P 型）。',
      captionEn: 'Group V phosphorus donates free electrons (N-type); Group III boron introduces mobile holes (P-type).',
    },
    '04': {
      labelZh: 'CONCEPT DIAGRAM · PN 接面與耗盡區',
      labelEn: 'CONCEPT DIAGRAM · PN JUNCTION & DEPLETION REGION',
      captionZh: 'P/N 交界形成內建電場與耗盡區，順向偏壓縮窄阻障導通、逆向偏壓加寬阻斷電流。',
      captionEn: 'Diffusion leaves fixed ions forming a built-in barrier: forward bias narrows it, reverse bias widens it.',
    },
    '05': {
      labelZh: 'CONCEPT DIAGRAM · MOSFET 電場控制通道',
      labelEn: 'CONCEPT DIAGRAM · MOSFET FIELD-CONTROLLED CHANNEL',
      captionZh: '閘極（Gate）透過 SiO₂ 絕緣層施加電場，吸出反轉電子通道連接 Source 與 Drain。',
      captionEn: 'Gate voltage across thin SiO₂ induces an inversion channel linking Source and Drain without DC gate current.',
    },
  };

  const info = meta[articleId];
  if (!info) {
    return null;
  }

  return (
    <figure className={styles.diagramCard}>
      <div className={styles.diagramHeader}>
        <span className={styles.diagramEyebrow}>{zh ? info.labelZh : info.labelEn}</span>
      </div>
      <div className={styles.diagramStage}>
        {articleId === '01' && (
          <svg viewBox="0 0 560 190" role="img" aria-label={zh ? '導體、半導體與絕緣體能帶比較圖' : 'Energy band comparison diagram'}>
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
          </svg>
        )}

        {articleId === '02' && (
          <svg viewBox="0 0 560 190" role="img" aria-label={zh ? '矽晶體四價共價鍵示意圖' : 'Silicon covalent bond lattice diagram'}>
            {/* Shared bond lines */}
            <line x1="280" y1="95" x2="280" y2="30" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
            <line x1="280" y1="95" x2="280" y2="160" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
            <line x1="280" y1="95" x2="170" y2="95" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
            <line x1="280" y1="95" x2="390" y2="95" stroke="#475569" strokeWidth="8" strokeLinecap="round" />

            {/* Electron pairs along covalent bonds */}
            {[
              [274, 62], [286, 62],
              [274, 128], [286, 128],
              [225, 89], [225, 101],
              [335, 89], [335, 101],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="4.2" fill="#38bdf8" />
            ))}

            {/* Neighbor Si atoms */}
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

            {/* Center Si atom */}
            <circle cx="280" cy="95" r="24" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="2.5" />
            <text x="280" y="100" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">Si</text>

            <text x="488" y="75" textAnchor="middle" fill="#93c5fd" fontSize="11.5" fontWeight="700">{zh ? '共用電子對' : 'Shared Pair'}</text>
            <text x="488" y="95" textAnchor="middle" fill="#94a3b8" fontSize="10.5">{zh ? '4 個共價鍵' : '4 Covalent Bonds'}</text>
            <text x="488" y="114" textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontFamily="monospace">8 e⁻ Octet</text>
          </svg>
        )}

        {articleId === '03' && (
          <svg viewBox="0 0 560 190" role="img" aria-label={zh ? 'N型與P型摻雜載子示意圖' : 'N-type and P-type doping diagram'}>
            {/* N-type */}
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

            {/* P-type */}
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
          </svg>
        )}

        {articleId === '04' && (
          <svg viewBox="0 0 560 190" role="img" aria-label={zh ? 'PN接面與耗盡區示意圖' : 'PN junction and depletion region diagram'}>
            <rect x="44" y="34" width="180" height="96" rx="8" fill="rgba(244,63,94,0.16)" stroke="#fb7185" strokeWidth="1.5" />
            <rect x="224" y="34" width="112" height="96" fill="rgba(148,163,184,0.14)" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3" />
            <rect x="336" y="34" width="180" height="96" rx="8" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth="1.5" />

            <text x="134" y="58" textAnchor="middle" fill="#fda4af" fontSize="13" fontWeight="700">P-Type (h⁺)</text>
            <text x="280" y="56" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">{zh ? '耗盡區' : 'Depletion'}</text>
            <text x="426" y="58" textAnchor="middle" fill="#7dd3fc" fontSize="13" fontWeight="700">N-Type (e⁻)</text>

            {/* Holes on P side */}
            {[80, 115, 150, 185].map((x) => (
              <circle key={x} cx={x} cy="90" r="6" fill="none" stroke="#fb7185" strokeWidth="2" />
            ))}
            {/* Fixed ions inside depletion zone */}
            <text x="250" y="92" textAnchor="middle" fill="#fda4af" fontSize="14" fontWeight="700">⊖ ⊖</text>
            <text x="310" y="92" textAnchor="middle" fill="#7dd3fc" fontSize="14" fontWeight="700">⊕ ⊕</text>
            {/* Electrons on N side */}
            {[375, 410, 445, 480].map((x) => (
              <circle key={x} cx={x} cy="90" r="5.5" fill="#38bdf8" />
            ))}

            {/* Built-in E-field arrow */}
            <line x1="316" y1="112" x2="244" y2="112" stroke="#f59e0b" strokeWidth="2" />
            <polygon points="240,112 249,107 249,117" fill="#f59e0b" />
            <text x="280" y="160" textAnchor="middle" fill="#fbbf24" fontSize="11.5" fontWeight="600">
              {zh ? '內建電場阻擋擴散 · 順偏導通 / 逆偏阻斷' : 'Built-in field blocks diffusion · Forward ON / Reverse OFF'}
            </text>
          </svg>
        )}

        {articleId === '05' && (
          <svg viewBox="0 0 560 190" role="img" aria-label={zh ? 'MOSFET 結構與通道形成示意圖' : 'MOSFET cross-section diagram'}>
            {/* Substrate */}
            <rect x="70" y="82" width="420" height="84" rx="8" fill="rgba(51,65,85,0.45)" stroke="#64748b" strokeWidth="1.5" />
            <text x="280" y="148" textAnchor="middle" fill="#94a3b8" fontSize="11.5" fontWeight="600">
              {zh ? 'P 型矽基底 (P-Substrate / Body)' : 'P-Type Silicon Substrate (Body)'}
            </text>

            {/* Source N+ & Drain N+ */}
            <rect x="90" y="82" width="96" height="44" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="138" y="109" textAnchor="middle" fill="#e0f2fe" fontSize="12" fontWeight="700">Source (N⁺)</text>

            <rect x="374" y="82" width="96" height="44" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="422" y="109" textAnchor="middle" fill="#e0f2fe" fontSize="12" fontWeight="700">Drain (N⁺)</text>

            {/* Induced channel */}
            <rect x="186" y="83" width="188" height="16" fill="rgba(34,197,94,0.35)" stroke="#22c55e" strokeWidth="1.2" strokeDasharray="4 2" />
            <text x="280" y="94.5" textAnchor="middle" fill="#86efac" fontSize="10" fontWeight="700">
              {zh ? '電場感應通道 (e⁻ Channel)' : 'Induced e⁻ Channel'}
            </text>

            {/* Oxide + Gate */}
            <rect x="186" y="64" width="188" height="16" fill="rgba(250,204,21,0.25)" stroke="#facc15" strokeWidth="1.2" />
            <text x="280" y="75" textAnchor="middle" fill="#fef08a" fontSize="9.5" fontWeight="700">SiO₂ {zh ? '絕緣氧化層' : 'Gate Oxide'}</text>

            <rect x="206" y="34" width="148" height="28" rx="5" fill="#2563eb" stroke="#93c5fd" strokeWidth="1.5" />
            <text x="280" y="52" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">Gate (Vg &gt; Vth)</text>

            {/* Terminals */}
            <line x1="138" y1="82" x2="138" y2="26" stroke="#94a3b8" strokeWidth="2" />
            <line x1="280" y1="34" x2="280" y2="14" stroke="#60a5fa" strokeWidth="2" />
            <line x1="422" y1="82" x2="422" y2="26" stroke="#94a3b8" strokeWidth="2" />
          </svg>
        )}
      </div>
      <figcaption className={styles.diagramCaption}>{zh ? info.captionZh : info.captionEn}</figcaption>
    </figure>
  );
}
