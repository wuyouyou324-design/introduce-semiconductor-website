import { useState } from 'react';
import type { Language } from '../../data/translations';
import styles from './HeroSiliconStage.module.css';

type HeroGate = 'AND' | 'XOR' | 'NAND';

interface HeroSiliconStageProps {
  language: Language;
  onOpenLab: () => void;
}

const GATES: HeroGate[] = ['AND', 'XOR', 'NAND'];

function computeGateOutput(gate: HeroGate, a: 0 | 1, b: 0 | 1): 0 | 1 {
  if (gate === 'AND') return (a & b) as 0 | 1;
  if (gate === 'XOR') return (a ^ b) as 0 | 1;
  return Number(!(a & b)) as 0 | 1;
}

export function HeroSiliconStage({ language, onOpenLab }: HeroSiliconStageProps) {
  const [gate, setGate] = useState<HeroGate>('XOR');
  const [inputA, setInputA] = useState<0 | 1>(1);
  const [inputB, setInputB] = useState<0 | 1>(0);

  const output = computeGateOutput(gate, inputA, inputB);
  const isZh = language === 'zh';

  const traceA = inputA ? '#38bdf8' : '#3f3f46';
  const traceB = inputB ? '#38bdf8' : '#3f3f46';
  const traceOut = output ? '#10b981' : '#3f3f46';

  return (
    <div className={styles.stageCard} aria-label={isZh ? '互動邏輯閘晶片模擬' : 'Interactive logic gate chip simulator'}>
      <div className={styles.stageTopBar}>
        <div className={styles.statusGroup}>
          <span className={`${styles.statusDot} ${output ? styles.active : ''}`} aria-hidden="true" />
          <span className={styles.stageTitle}>SILICON_CORE // {gate}</span>
        </div>
        <div className={styles.gateSwitch} role="group" aria-label={isZh ? '切換展示邏輯閘' : 'Select preview logic gate'}>
          {GATES.map((item) => (
            <button
              key={item}
              type="button"
              className={`${styles.gatePill} ${gate === item ? styles.gatePillActive : ''}`}
              aria-pressed={gate === item}
              onClick={() => setGate(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.diagramWrap}>
        <svg viewBox="0 0 360 190" className={styles.diagramSvg} role="img" aria-label={`${inputA} ${gate} ${inputB} = ${output}`}>
          <defs>
            <pattern id="hero-die-grid" width="18" height="18" patternUnits="userSpaceOnUse">
              <path d="M 18 0 L 0 0 0 18" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
            </pattern>
            <filter id="signal-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect x="0" y="0" width="360" height="190" rx="12" fill="url(#hero-die-grid)" />

          {/* Input & Output Traces */}
          <path
            d="M 46 60 H 112 C 122 60 124 76 136 76"
            fill="none"
            stroke={traceA}
            strokeWidth="3"
            strokeLinecap="round"
            filter={inputA ? 'url(#signal-glow)' : undefined}
          />
          <path
            d="M 46 130 H 112 C 122 130 124 114 136 114"
            fill="none"
            stroke={traceB}
            strokeWidth="3"
            strokeLinecap="round"
            filter={inputB ? 'url(#signal-glow)' : undefined}
          />
          <path
            d="M 224 95 H 312"
            fill="none"
            stroke={traceOut}
            strokeWidth="3.5"
            strokeLinecap="round"
            filter={output ? 'url(#signal-glow)' : undefined}
          />

          {/* Input Pins */}
          <circle cx="42" cy="60" r="14" fill="#18181b" stroke={traceA} strokeWidth="2" />
          <text x="42" y="64" textAnchor="middle" fill="#fafafa" fontSize="11" fontWeight="700" fontFamily="var(--mono)">
            A:{inputA}
          </text>

          <circle cx="42" cy="130" r="14" fill="#18181b" stroke={traceB} strokeWidth="2" />
          <text x="42" y="134" textAnchor="middle" fill="#fafafa" fontSize="11" fontWeight="700" fontFamily="var(--mono)">
            B:{inputB}
          </text>

          {/* Central Silicon Die Package */}
          <rect
            x="136"
            y="47"
            width="88"
            height="96"
            rx="14"
            fill="#111114"
            stroke={output ? '#10b981' : '#3f3f46'}
            strokeWidth="2"
          />
          <rect
            x="148"
            y="59"
            width="64"
            height="72"
            rx="8"
            fill="#18181b"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />
          {/* Die Pins */}
          <path
            d="M158 47V39M180 47V39M202 47V39M158 143V151M180 143V151M202 143V151"
            stroke="#52525b"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <text x="180" y="91" textAnchor="middle" fill="#a1a1aa" fontSize="10" fontWeight="600" fontFamily="var(--mono)">
            CMOS
          </text>
          <text x="180" y="109" textAnchor="middle" fill={output ? '#34d399' : '#e4e4e7'} fontSize="15" fontWeight="700" fontFamily="var(--mono)">
            {gate}
          </text>

          {/* Output Node */}
          <rect
            x="294"
            y="77"
            width="42"
            height="36"
            rx="10"
            fill={output ? 'rgba(16, 185, 129, 0.16)' : '#18181b'}
            stroke={traceOut}
            strokeWidth="2"
          />
          <text x="315" y="99" textAnchor="middle" fill={output ? '#34d399' : '#a1a1aa'} fontSize="13" fontWeight="700" fontFamily="var(--mono)">
            {output}
          </text>
        </svg>
      </div>

      <div className={styles.stageControls}>
        <div className={styles.inputButtons}>
          <button
            type="button"
            className={`${styles.signalBtn} ${inputA ? styles.signalBtnOn : ''}`}
            aria-pressed={Boolean(inputA)}
            onClick={() => setInputA((prev) => (prev ? 0 : 1))}
          >
            <span>IN A</span>
            <strong>{inputA}</strong>
          </button>
          <button
            type="button"
            className={`${styles.signalBtn} ${inputB ? styles.signalBtnOn : ''}`}
            aria-pressed={Boolean(inputB)}
            onClick={() => setInputB((prev) => (prev ? 0 : 1))}
          >
            <span>IN B</span>
            <strong>{inputB}</strong>
          </button>
        </div>

        <div className={styles.readoutGroup}>
          <span className={styles.equation}>
            {inputA} {gate} {inputB} = <strong>{output}</strong>
          </span>
          <button type="button" className={styles.openLabLink} onClick={onOpenLab}>
            {isZh ? '完整實驗室' : 'Full Lab'} <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
