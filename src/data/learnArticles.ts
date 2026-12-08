export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface RelatedLabInfo {
  path: string;
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  tasks: string[];
}

export interface ArticleFormula {
  expression: string;
  note: string;
}

export interface ArticleCallout {
  type: 'tip' | 'deep-dive' | 'engineering';
  title: string;
  body: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  formula?: ArticleFormula;
  callout?: ArticleCallout;
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface MisconceptionItem {
  myth: string;
  reality: string;
}

export interface ArticleContent {
  title: string;
  eyebrow: string;
  readTime: string;
  level: string;
  summary: string;
  sections: ArticleSection[];
  comparisonTable: ComparisonTable;
  misconceptions: MisconceptionItem[];
  keyPoints: string[];
  conceptTitle: string;
  conceptDesc: string;
  relatedLab: RelatedLabInfo;
  quiz: QuizQuestion[];
}

export interface LessonArticle {
  id: string;
  number: string;
  stageId: 'stage-1' | 'stage-2' | 'stage-3';
  relatedGlossaryIds: string[];
  zh: ArticleContent;
  en: ArticleContent;
}

export const learnArticles: LessonArticle[] = [
  {
    id: '01',
    number: '01',
    stageId: 'stage-1',
    relatedGlossaryIds: ['semiconductor', 'doping'],
    zh: {
      title: '導體、絕緣體與半導體',
      eyebrow: '學習路徑 · 階段 01 · 核心基礎 01',
      readTime: '8 分鐘精讀',
      level: '入門物理',
      summary:
        '導體幾乎永遠導通、絕緣體徹底封鎖電流；真正讓晶片成為「智慧開關」的，是能隙寬度適中、載子濃度可隨溫度、光照與電場指數級調控的半導體。',
      sections: [
        {
          id: '01-bands',
          heading: '1. 從獨立原子到「能帶」的形成',
          paragraphs: [
            '單獨一顆原子的電子只能待在離散的能階上（如 1s、2s、2p 軌域）。但當數以億計的原子緊密排列成固體晶格時，相鄰原子的電子雲會彼此重疊。根據量子力學的**包利不相容原理（Pauli Exclusion Principle）**，同一系統內不能有兩個完全相同量子態的電子，原本單一的能階因此分裂成無數條極為密集的能階，看起來就像一條連續的帶狀區域，稱為**能帶（Energy Band）**。',
            '決定材料導電性的關鍵在於兩條最外層的能帶：下方填滿電子的稱為**價帶（Valence Band, $E_v$）**，上方空著等待電子移動的稱為**導帶（Conduction Band, $E_c$）**。兩者之間沒有電子可以駐留的能量禁區，就是**能隙（Band Gap, $E_g$）**。'
          ],
          callout: {
            type: 'deep-dive',
            title: '關鍵指標：費米能階（Fermi Level, Ef）',
            body: '在絕對零度（0 K）下，電子填滿的最高能量邊界稱為費米能階。導體的費米能階直接落在導帶之中；純半導體的費米能階則恰好位於價帶與導帶正中央的能隙裡，這也是為什麼純矽在 0 K 時不導電的原因。'
          }
        },
        {
          id: '01-why-not-copper',
          heading: '2. 為什麼電腦晶片不能只用導電更好的銅？',
          paragraphs: [
            '很多人直覺以為「導電越快越好」，但一顆處理器真正需要的不是永遠打開的水龍頭，而是每秒能切換數十億次的**精密閥門**。金屬（如銅、鋁）的價帶與導帶彼此重疊（`Eg ≈ 0 eV`），每立方公分擁有約 `8.5 × 10²²` 顆自由電子。就算只施加極微小的電壓，電子也會立刻流動——你幾乎無法用電場「關掉」銅線裡的電流。',
            '相反地，絕緣體如晶片常用的二氧化矽（`SiO₂`），能隙高達約 `9.0 eV`。室溫下熱能僅約 `0.0259 eV`，電子幾乎不可能跨越這道高牆，因此 `SiO₂` 非常適合用來做電晶體的閘極絕緣層與導線隔離層。'
          ]
        },
        {
          id: '01-intrinsic-carriers',
          heading: '3. 成對誕生的載子與指數級熱激發',
          paragraphs: [
            '在室溫（300 K）下，矽（Si）的能隙約為 `1.12 eV`。雖然大多數電子仍被鎖在價帶，但少數高能電子會吸收晶格熱振動（聲子）的能量，躍遷至導帶成為**自由電子（n）**，同時在價帶留下一個帶正電效應的空位，稱為**電洞（Hole, p）**。',
            '在純矽（本質半導體）中，自由電子與電洞總是成對產生（`n = p = ni`）。室溫下矽的本質載子濃度 `ni ≈ 1.5 × 10¹⁰ cm⁻³`。對比矽原子密度 `5 × 10²² cm⁻³`，這代表平均約每 **3 兆顆矽原子** 中才有一對熱激發載子——所以純矽的導電率其實非常低，必須靠後續的「摻雜」與「閘極電場」才能精準控制導通與關閉。'
          ],
          formula: {
            expression: 'ni ∝ T^(3/2) · exp( -Eg / (2 · kB · T) )',
            note: '本質載子濃度隨能隙 Eg 呈指數衰減，並隨溫度 T 上升呈指數暴增；這也是晶片過熱時漏電流會急劇惡化（甚至熱失控）的物理根源。'
          }
        },
        {
          id: '01-wide-bandgap',
          heading: '4. 超越矽的極限：第三代寬能隙半導體（SiC / GaN）',
          paragraphs: [
            '矽的 `1.12 eV` 能隙雖然非常適合做低電壓數位邏輯（CPU / GPU），但在電動車逆變器、高鐵牽引或 800V 快充等**高壓、高溫、高頻**場景下，矽很容易因為熱激發或電場過強而發生崩潰漏電。',
            '因此工程界發展出**碳化矽（SiC, 3.26 eV）**與**氮化鎵（GaN, 3.4 eV）**等寬能隙半導體。更寬的能隙帶來約 10 倍的臨界崩潰電場強度，讓充電器與車用功率模組體積大幅縮小、轉換效率更高。'
          ],
          callout: {
            type: 'engineering',
            title: '工程實務：為什麼筆電氮化鎵（GaN）快充能做這麼小？',
            body: 'GaN 的 3.4 eV 寬能隙與高電子飽和速度，讓功率開關能以更高的頻率切換而不易擊穿，進而縮小變壓器與電容體積，把過去像磚塊一樣的 100W 充電器縮小到掌心大小。'
          }
        }
      ],
      comparisonTable: {
        title: '常見材料能隙與晶片應用對照表（300 K）',
        headers: ['材料', '分類', '室溫能隙 Eg', '導電特性與限制', '在晶片／電子中的角色'],
        rows: [
          ['銅 (Cu)', '導體', '0 eV（能帶重疊）', '自由電子極多，無法用電場關斷', '晶片內部的多層金屬互連導線'],
          ['鍺 (Ge)', '窄能隙半導體', '0.67 eV', '載子遷移率高，但高溫極易漏電', '早期電晶體；現用於高速光偵測或應變矽'],
          ['矽 (Si)', '核心半導體', '1.12 eV', '導電率可精準調控，表面易生成 SiO₂', 'CPU、GPU、記憶體與 95%+ 積體電路基底'],
          ['碳化矽 / 氮化鎵', '寬能隙半導體', '3.26 / 3.4 eV', '耐高壓、耐高溫、高頻切換損耗極低', '電動車逆變器、5G 射頻與高功率快充'],
          ['二氧化矽 (SiO₂)', '絕緣體', '約 9.0 eV', '極寬禁帶阻擋電子與電洞通過', '電晶體閘極隔離層與晶片保護介電層']
        ]
      },
      misconceptions: [
        {
          myth: '誤解：半導體的導電能力大概是銅的一半，介於中間剛剛好。',
          reality: '完全不是線性的一半！純矽在室溫的電阻率比銅高出超過 10¹¹ 倍，本質上非常接近絕緣體；真正的價值在於能透過摻雜與電壓，在「幾乎不導電」與「高度導電」之間切換 6～8 個數量級。'
        },
        {
          myth: '誤解：能隙越小越好，這樣電子比較容易跳過去，晶片跑更快。',
          reality: '能隙太小（例如 0.67 eV 的鍺或更窄材料）會導致室溫下就有大量電子靠熱能亂跳，晶片還沒開機就嚴重漏電發熱，無法維持穩定的「0」與「1」狀態。'
        }
      ],
      keyPoints: [
        '能帶理論決定電性：導體價帶與導帶重疊（Eg ≈ 0）；絕緣體能隙過寬（SiO₂ ≈ 9 eV）；矽（1.12 eV）位於可精準調控的黃金區間。',
        '矽的本質載子濃度 ni 隨溫度呈指數上升，解釋了為何高階處理器過熱會出現漏電暴增與降頻保護。',
        '寬能隙材料（SiC / GaN）並不是要取代矽做 CPU，而是專攻高壓、高溫與高頻的功率電子領域。'
      ],
      conceptTitle: '能隙（Band Gap）決定材料的開關潛力',
      conceptDesc:
        '數位世界需要的是「能徹底關閉、又能瞬間開啟」的可控開關。適中的能隙讓熱能、光子或電場得以調控載子密度，這正是半導體與純金屬的本質分水嶺。',
      relatedLab: {
        path: '/lab/band-gap',
        badge: '實驗任務 · BAND GAP LAB',
        title: '帶著問題進模擬器：能帶結構與載子躍遷',
        description: '別只看文字！現在前往能帶結構模擬器，完成以下三個實測任務來驗證本課公式：',
        ctaLabel: '前往能帶結構模擬器',
        tasks: [
          '切換「銅 (Cu)」與「金剛石 / 絕緣體」，觀察兩者在室溫與高溫下的能帶重疊與電子躍遷差異。',
          '選取「矽 (Si)」，將溫度從 300 K 慢慢拉高到 500 K，觀察導帶電子與價帶電洞數量的指數級變化。',
          '比較「鍺 (Ge, 0.67 eV)」與「矽 (Si, 1.12 eV)」在相同溫度下的躍遷數量，理解為何鍺較容易發生高溫漏電。'
        ]
      },
      quiz: [
        {
          question: '為什麼處理器的邏輯開關必須用半導體（如矽），而不能直接用導電率高出許多的銅？',
          options: [
            '因為銅在室溫下沒有自由電子',
            '因為銅的能帶重疊（Eg ≈ 0），無法用電場將電流可靠地切換到「關閉（0）」狀態',
            '因為銅無法承受任何微安培等級的電流'
          ],
          correctIndex: 1,
          explanation: '數位邏輯需要清晰的 ON 與 OFF。金屬沒有能隙，自由電子密度高達 10²²/cm³，外部電場無法把它清空關斷；半導體則可透過能隙與摻雜/閘極電場精準切換導通與阻斷。'
        },
        {
          question: '根據本質載子公式 ni ∝ exp(-Eg / 2kBT)，為什麼早期用鍺（Eg = 0.67 eV）做的電晶體在稍微發熱後就容易失效？',
          options: [
            '能隙較小導致室溫與高溫下熱激發產生的本徵載子過多，造成嚴重漏電與熱失控',
            '因為鍺在 50°C 就會融化成液體',
            '因為鍺的能隙會隨溫度上升變寬到 9 eV'
          ],
          correctIndex: 0,
          explanation: 'Eg 較小時，指數項 -Eg/(2kBT) 較不負，溫度略升就會產生大量熱激發電子電洞對，讓開關關不緊而漏電失控。'
        },
        {
          question: '如果工程師要設計一台 800V 電動車快充功率模組，為什麼會優先選擇 SiC 或 GaN 而非純矽？',
          options: [
            '因為 SiC 與 GaN 的能隙為 0 eV，導電阻力最低',
            '因為寬能隙（>3.2 eV）能承受更高的崩潰電場與工作溫度，且切換損耗更低',
            '因為 SiC 的價格比矽晶圓便宜十倍'
          ],
          correctIndex: 1,
          explanation: '寬能隙材料具備約 10 倍於矽的臨界崩潰電場，在高壓與高溫條件下不會輕易擊穿漏電，特別適合功率轉換元件。'
        }
      ]
    },
    en: {
      title: 'Conductors, Insulators, and Semiconductors',
      eyebrow: 'Learning Path · Stage 01 · Core Basics 01',
      readTime: '8 min read',
      level: 'Starter Physics',
      summary:
        'Conductors stay permanently on and insulators block current completely. What turns silicon into an intelligent switch is a moderate band gap whose carrier density responds exponentially to temperature, light, and electric fields.',
      sections: [
        {
          id: '01-bands',
          heading: '1. From Discrete Atomic Orbitals to Energy Bands',
          paragraphs: [
            'An isolated atom confines electrons to discrete energy levels (1s, 2s, 2p). When billions of atoms pack into a crystal lattice, neighboring orbitals overlap. Under the **Pauli Exclusion Principle**, no two electrons in the same system can share an identical quantum state, splitting each discrete orbital into billions of closely spaced levels called **Energy Bands**.',
            'Electrical behavior is governed by two outermost bands: the lower electron-filled **Valence Band (Ev)** and the upper empty **Conduction Band (Ec)**. The forbidden energy zone between them is the **Band Gap (Eg)**.'
          ],
          callout: {
            type: 'deep-dive',
            title: 'Key Concept: The Fermi Level (Ef)',
            body: 'At absolute zero (0 K), the highest occupied energy boundary is the Fermi level. In metals, Ef sits inside the conduction band; in intrinsic semiconductors, Ef sits right in the middle of the band gap, explaining why pure silicon acts like an insulator at 0 K.'
          }
        },
        {
          id: '01-why-not-copper',
          heading: '2. Why Can’t We Build Logic Chips Out of Pure Copper?',
          paragraphs: [
            'It is tempting to think "faster conduction is always better," yet a processor does not need an always-open firehose—it needs a **microscopic valve** switching billions of times per second. In copper, the valence and conduction bands overlap (`Eg ≈ 0 eV`), providing `~8.5 × 10²²` free electrons per cubic centimeter. Even a tiny voltage drives current, and an external electric field cannot turn it off.',
            'Conversely, insulators such as silicon dioxide (`SiO₂`) feature a huge `~9.0 eV` gap. Because room-temperature thermal energy is only `~0.0259 eV`, electrons cannot leap across, making `SiO₂` ideal for gate dielectrics and wire isolation.'
          ]
        },
        {
          id: '01-intrinsic-carriers',
          heading: '3. Carrier Pair Generation & Exponential Thermal Excitation',
          paragraphs: [
            'At room temperature (300 K), silicon has a moderate band gap of `1.12 eV`. Most electrons stay locked in covalent bonds, but energetic lattice vibrations (phonons) kick a small fraction across the gap into the conduction band as **free electrons (n)**, leaving behind positively charged vacancies called **holes (p)**.',
            'In pure (intrinsic) silicon, carriers appear in pairs (`n = p = ni`), with `ni ≈ 1.5 × 10¹⁰ cm⁻³` at 300 K. Compared to silicon’s atomic density of `5 × 10²² cm⁻³`, only one in roughly **3 trillion atoms** yields a thermally excited pair—meaning intrinsic silicon is still poorly conductive until engineered via doping and gate fields.'
          ],
          formula: {
            expression: 'ni ∝ T^(3/2) · exp( -Eg / (2 · kB · T) )',
            note: 'Intrinsic carrier concentration drops exponentially with Eg and surges exponentially with temperature T—explaining why overheating chips suffer severe leakage current.'
          }
        },
        {
          id: '01-wide-bandgap',
          heading: '4. Beyond Silicon: Wide-Bandgap SiC & GaN',
          paragraphs: [
            'Silicon’s `1.12 eV` gap excels for low-voltage digital logic (CPUs/GPUs), but in 800V EV traction inverters or high-power chargers, high electric fields and heat push silicon past its breakdown limits.',
            'Engineers therefore turn to wide-bandgap semiconductors like **Silicon Carbide (SiC, 3.26 eV)** and **Gallium Nitride (GaN, 3.4 eV)**. A wider gap delivers ~10× higher critical breakdown electric field, shrinking power converters dramatically.'
          ],
          callout: {
            type: 'engineering',
            title: 'Real-World Engineering: Why GaN Chargers Are Pocket-Sized',
            body: 'GaN’s 3.4 eV band gap and high electron velocity allow power transistors to switch at much higher frequencies with low loss, letting engineers shrink bulky transformers and capacitors inside 100W laptop chargers.'
          }
        }
      ],
      comparisonTable: {
        title: 'Band Gap & Semiconductor Material Comparison (300 K)',
        headers: ['Material', 'Class', 'Band Gap (Eg)', 'Electrical Behavior', 'Primary Chip / System Role'],
        rows: [
          ['Copper (Cu)', 'Conductor', '0 eV (Overlapping)', 'Abundant free electrons; cannot be switched off', 'On-chip multi-layer metal interconnects'],
          ['Germanium (Ge)', 'Narrow-Gap Semi', '0.67 eV', 'High mobility, but leaks heavily when warm', 'First transistors; modern photodetectors & strained Si'],
          ['Silicon (Si)', 'Core Semiconductor', '1.12 eV', 'Tunable conductivity + native SiO₂ insulator', 'CPUs, GPUs, memory, and 95%+ of integrated circuits'],
          ['SiC / GaN', 'Wide-Bandgap Semi', '3.26 / 3.4 eV', 'Withstands high voltage, heat, and fast switching', 'EV inverters, 5G RF amplifiers, compact fast chargers'],
          ['Silicon Dioxide (SiO₂)', 'Insulator', '~9.0 eV', 'Wide barrier blocks carrier conduction', 'MOSFET gate dielectric and isolation layers']
        ]
      },
      misconceptions: [
        {
          myth: 'Myth: A semiconductor conducts roughly half as well as copper.',
          reality: 'It is nowhere near half! Intrinsic silicon at room temperature is over 10¹¹× more resistive than copper. Its superpower is that doping and gate voltage can swing conductivity across 6–8 orders of magnitude.'
        },
        {
          myth: 'Myth: A smaller band gap is always better so electrons move more easily.',
          reality: 'Too small a gap (like Ge at 0.67 eV) lets thermal noise flood the conduction band at modest temperatures, ruining the distinction between digital OFF and ON.'
        }
      ],
      keyPoints: [
        'Energy band structure separates metals (0 eV overlap), insulators (~9 eV SiO₂), and tunable semiconductors (1.12 eV Si).',
        'Intrinsic carrier density ni grows exponentially with temperature, driving leakage and thermal throttling in hot processors.',
        'Wide-bandgap materials (SiC, GaN) complement silicon in high-voltage, high-temperature power electronics.'
      ],
      conceptTitle: 'Band Gap Sets the Switching Window',
      conceptDesc:
        'Digital electronics demands switches that turn completely off and cleanly on. A moderate band gap enables heat, photons, and electric fields to modulate carrier density across orders of magnitude.',
      relatedLab: {
        path: '/lab/band-gap',
        badge: 'LAB CHALLENGE · BAND GAP',
        title: 'Verify It Live: Band Gap & Excitation Simulator',
        description: 'Open the interactive simulator and complete these three checks to see the equations in action:',
        ctaLabel: 'Open Band Gap Simulator',
        tasks: [
          'Compare Copper (Cu) against Diamond/Insulator to see overlapping bands vs. an insurmountable gap.',
          'Select Silicon (Si) and raise temperature from 300 K to 500 K to watch electron-hole pairs surge exponentially.',
          'Compare Germanium (0.67 eV) vs. Silicon (1.12 eV) at elevated temperature to see why narrow-gap devices leak sooner.'
        ]
      },
      quiz: [
        {
          question: 'Why must digital logic switches be built from semiconductors rather than better-conducting copper?',
          options: [
            'Copper has no free electrons at room temperature',
            'Copper has overlapping bands (Eg ≈ 0), so an electric field cannot turn off its huge electron density',
            'Copper melts at 1 volt'
          ],
          correctIndex: 1,
          explanation: 'Logic requires clean ON and OFF states. Metals lack a band gap and remain permanently conductive; semiconductors can be depleted or inverted by fields and doping.'
        },
        {
          question: 'Using ni ∝ exp(-Eg / 2kBT), why did early Germanium (0.67 eV) transistors fail easily when warm?',
          options: [
            'Its smaller band gap causes thermal excitation to flood the crystal with leakage carriers',
            'Germanium turns into a liquid at 50°C',
            'Its band gap widens to 9 eV when heated'
          ],
          correctIndex: 0,
          explanation: 'With a smaller Eg, thermal energy kBT easily excites carriers across the gap, causing runaway leakage current.'
        },
        {
          question: 'Why do 800V EV traction inverters favor SiC or GaN over pure silicon?',
          options: [
            'SiC and GaN have a 0 eV band gap',
            'Wide band gaps (>3.2 eV) withstand much higher breakdown electric fields and temperatures with lower switching loss',
            'SiC wafers cost one-tenth as much as silicon wafers'
          ],
          correctIndex: 1,
          explanation: 'Wide-bandgap semiconductors tolerate ~10× higher critical electric fields without avalanche breakdown, ideal for high-voltage power conversion.'
        }
      ]
    }
  },
  {
    id: '02',
    number: '02',
    stageId: 'stage-1',
    relatedGlossaryIds: ['wafer', 'semiconductor'],
    zh: {
      title: '矽晶體與共價鍵',
      eyebrow: '學習路徑 · 階段 01 · 核心基礎 02',
      readTime: '8 分鐘精讀',
      level: '材料結構',
      summary:
        '矽原子透過四價 sp³ 共價鍵構成完美的金剛石立方晶格，不僅需要 9N～11N 的極致單晶純度與特定晶面取向，更憑藉表面自然生成的 SiO₂ 絕緣層擊敗鍺，奠定平面積體電路的百年基石。',
      sections: [
        {
          id: '02-covalent',
          heading: '1. 四價電子與 sp³ 正四面體晶格',
          paragraphs: [
            '矽（Si，原子序 14）位於元素週期表第四族，最外層擁有 4 個價電子。為了達成穩定的八隅體電子組態，每個矽原子會透過 `sp³` 混成軌域，與周圍 4 個等距離的鄰近矽原子各共用 1 對電子，形成夾角 `109.5°` 的正四面體**共價鍵（Covalent Bond）**。',
            '這種三維週期性排列構成了**金剛石立方晶格（Diamond Cubic Lattice）**，晶格常數 `a = 5.43 Å`（0.543 奈米），每立方公分塞滿了約 `5 × 10²²` 顆矽原子。在低溫下電子被緊緊鎖在共價鍵中，提供極佳的機械強度與化學穩定度。'
          ]
        },
        {
          id: '02-purity',
          heading: '2. 為什麼需要 9N～11N 的「電子級單晶矽」？',
          paragraphs: [
            '地殼中到處都是二氧化矽（石英砂），但冶金級矽（約 98% 純度）遠遠不能用來做晶片。太陽能電池大約需要 `6N`（99.9999%）純度的多晶或單晶矽；而現代邏輯晶片則要求高達 **9N 到 11N（99.9999999%～99.999999999%）** 的電子級單晶矽——相當於十億到一千億顆矽原子裡，最多只能容許 1 顆雜質原子。',
            '如果晶體不是「整塊連續的單晶」，而是由許多小晶粒拼湊而成的**多晶矽（Polysilicon）**，晶粒之間的交界處（晶界，Grain Boundary）會充滿斷裂的共價鍵（懸鍵）。這些缺陷會嚴重散射行進中的電子、降低載子遷移率，甚至引發漏電，因此晶圓廠必須透過**柴氏拉晶法（Czochralski, CZ）**拉出整根無差排的單晶矽晶柱。'
          ],
          formula: {
            expression: '5 × 10²² atoms/cm³  vs.  11N (≤ 5 × 10¹¹ impurities/cm³)',
            note: '晶圓中刻意摻雜的濃度通常在 10¹⁵～10¹⁸ cm⁻³；若原始基底雜質沒壓低到 10¹¹ cm⁻³ 以下，工程師就無法精準控制電晶體的臨界電壓。'
          }
        },
        {
          id: '02-orientation',
          heading: '3. 晶圓的隱藏密碼：(100) 與 (111) 晶面取向',
          paragraphs: [
            '你或許看過圓形矽晶圓邊緣有一道平邊或一個小凹槽（Notch），那不是裝飾，而是用來標記**晶體方向（Crystal Orientation）**。根據米勒指數（Miller Indices），切面最常見的是 **(100)** 與 **(111)** 兩種晶面。',
            '現代 MOSFET 與 CMOS 邏輯晶片幾乎清一色採用 **(100) 晶圓**：第一，`(100)` 晶面表面原子密度較適中，氧化後與 `SiO₂` 交界處的缺陷（界面陷阱態）最少，電子跑得最順；第二，`(100)` 晶圓沿著垂直方向自然解理，切出來的正方形晶片（Die）邊緣整齊，浪費最少。'
          ],
          callout: {
            type: 'tip',
            title: '知識點：為什麼 12 吋晶圓是 300mm，卻還是圓形的？',
            body: '因為柴氏拉晶法是將晶種浸入高溫熔融矽液中邊旋轉邊往上拉，自然形成圓柱體晶棒（Ingot），切片後就是圓形晶圓。面積越大的圓形晶圓，邊緣報廢比例越低、單片能切出的晶片數量越多。'
          }
        },
        {
          id: '02-oxide',
          heading: '4. 二氧化矽（SiO₂）：矽擊敗鍺的真正王牌',
          paragraphs: [
            '1947 年第一顆電晶體是用鍺（Ge）做的，鍺的電子與電洞遷移率甚至比矽還高，但為什麼最後統治半導體世界的是矽？除了儲量與能隙優勢外，決定勝負的王牌是**熱氧化成長的二氧化矽（Thermal SiO₂）**。',
            '只要將矽晶圓放進高溫氧氣爐管中，表面就會長出一層均勻、緻密、不溶於水、且與矽晶格完美銜接的 `SiO₂` 玻璃薄膜。這層薄膜既能當作微影製程的遮罩，更是 MOSFET 最關鍵的閘極絕緣層；反觀鍺的氧化物 `GeO₂` 既不穩定又會溶於水，讓鍺在平面積體電路競賽中徹底出局。'
          ]
        }
      ],
      comparisonTable: {
        title: '三種矽晶體結構特性與晶片用途比較',
        headers: ['結構型態', '原子排列秩序', '載子遷移率', '製造成本與難度', '在半導體產業的主要用途'],
        rows: [
          ['單晶矽 (Single-Crystal)', '整片晶圓呈現長程週期性單一晶格', '最高（散射最少）', '極高（需 9N–11N 與 CZ 拉晶）', '所有先進 CPU / GPU / DRAM 晶圓基底'],
          ['多晶矽 (Polysilicon)', '由許多方向不同的微米級單晶粒組成', '中等（晶界會散射載子）', '中等（可用化學氣相沉積生成）', '傳統 MOSFET 閘極電極、部分太陽能板'],
          ['非晶矽 (Amorphous Si)', '無長程秩序，鍵長與鍵角隨機扭曲', '極低（大量懸鍵陷阱）', '低（可低溫大面積沉積）', '薄膜電晶體（TFT-LCD 面板）、低成本感測器']
        ]
      },
      misconceptions: [
        {
          myth: '誤解：矽之所以成為晶片霸主，是因為它的電子移動速度在半導體裡最快。',
          reality: '恰恰相反！鍺（Ge）與砷化鎵（GaAs）的電子遷移率都比矽高好幾倍。矽稱王靠的是「適中能隙 + 完美熱氧化層 SiO₂ + 低成本大尺寸單晶量產能力」的綜合滿分。'
        },
        {
          myth: '誤解：只要純度達到 99.9%（3N）的工業矽就能拿來切晶圓做處理器。',
          reality: '3N 純度代表每 1000 顆原子就有 1 顆雜質，雜質密度比實際需要的摻雜濃度還高出百萬倍！做積體電路至少需要 9N～11N 的超高純度。'
        }
      ],
      keyPoints: [
        '矽原子透過 4 個 sp³ 共價鍵形成金剛石立方晶格，晶格完整度直接決定電子遷移率與晶片良率。',
        '電子級單晶矽需達 9N–11N 純度，才能確保後續摻雜濃度不會被背景雜質干擾。',
        '現代邏輯晶片首選 (100) 晶面晶圓，因為它與熱氧化層 SiO₂ 的界面缺陷最少，實現了可靠的平面製程。'
      ],
      conceptTitle: '完美晶格與原生氧化層的雙重護城河',
      conceptDesc:
        '單晶矽提供了近乎零缺陷的原子舞台，而高溫即可長出的 SiO₂ 薄膜提供了天選的絕緣護盾，兩者結合才讓數百億顆電晶體得以在同一片晶圓上穩定運作。',
      relatedLab: {
        path: '/manufacturing',
        badge: '製程實測 · WAFER FAB',
        title: '帶著問題看製程：從石英砂到 12 吋單晶圓',
        description: '前往「晶片製造工藝」頁面，依序點選前兩個步驟並觀察動態圖解：',
        ctaLabel: '前往晶片製造工藝',
        tasks: [
          '點選「01 純化與長晶」，觀察晶種如何在熔融多晶矽中旋轉拉出單晶矽晶柱（CZ 法）。',
          '切換到「02 切片與拋光」，思考為什麼晶圓必須經過化學機械平坦化（CMP）到鏡面等級才能進行微影。',
          '比較「03 薄膜沉積」中氣相沉積與本課提到的熱氧化成長，理解晶片如何堆疊出絕緣層。'
        ]
      },
      quiz: [
        {
          question: '為什麼積體電路必須使用「單晶矽」晶圓，而不能直接用便宜許多的「多晶矽」當主動區基底？',
          options: [
            '因為多晶矽完全不能摻雜硼或磷',
            '因為多晶矽存在大量「晶界」與懸鍵缺陷，會散射載子並造成電晶體特性失控與漏電',
            '因為多晶矽的顏色是透明的，微影機無法對焦'
          ],
          correctIndex: 1,
          explanation: '晶界會捕獲與散射電子，導致每個電晶體的開關速度與臨界電壓劇烈飄移，無法用於高密度邏輯晶片。'
        },
        {
          question: '現代 CMOS 邏輯晶圓多採用 (100) 晶面取向而非 (111)，最主要的原因是什麼？',
          options: [
            '(100) 晶面與熱氧化層 SiO₂ 的界面缺陷（界面陷阱態）最少，且容易整齊切割成矩形晶片',
            '(100) 晶面的矽原子價電子變成 5 個',
            '(111) 晶面無法在常溫下存在'
          ],
          correctIndex: 0,
          explanation: '(100) 晶面能大幅降低 Si/SiO₂ 界面懸鍵密度，提升通道遷移率與電晶體穩定度。'
        },
        {
          question: '當年矽（Si）能在平面積體電路競賽中徹底擊敗遷移率更高的鍺（Ge），最關鍵的材料優勢是？',
          options: [
            '矽是地殼中最輕的元素',
            '矽能高溫生長出緻密、絕緣性極佳且不溶於水的 SiO₂ 薄膜；GeO₂ 則不穩定且溶於水',
            '矽在室溫下呈現超導狀態'
          ],
          correctIndex: 1,
          explanation: '高品質的原生 SiO₂ 讓遮罩擴散、表面鈍化與 MOSFET 閘極絕緣變得簡單且極為可靠。'
        }
      ]
    },
    en: {
      title: 'Silicon Crystals and Covalent Bonds',
      eyebrow: 'Learning Path · Stage 01 · Core Basics 02',
      readTime: '8 min read',
      level: 'Material Structure',
      summary:
        'Silicon atoms lock into a diamond cubic lattice via four sp³ covalent bonds. Combining 9N–11N single-crystal purity, (100) wafer orientation, and its unmatched native SiO₂ insulator allowed silicon to defeat germanium and anchor modern ICs.',
      sections: [
        {
          id: '02-covalent',
          heading: '1. Four Valence Electrons and the Tetrahedral Lattice',
          paragraphs: [
            'Silicon (atomic number 14) sits in Group IV with four valence electrons. To complete a stable octet, each silicon atom forms `sp³` hybridized **covalent bonds** with four equidistant neighbors at `109.5°` angles.',
            'This periodic 3D network forms a **diamond cubic crystal lattice** with lattice constant `a = 5.43 Å` and an atomic density of `~5 × 10²² atoms/cm³`. Locked bonds give pure silicon high mechanical strength and chemical stability.'
          ]
        },
        {
          id: '02-purity',
          heading: '2. Why Chips Demand 9N–11N Single-Crystal Purity',
          paragraphs: [
            'Quartz sand (`SiO₂`) is abundant, yet metallurgical silicon (~98% pure) is useless for electronics. Solar cells use ~`6N` (99.9999%) silicon, whereas logic fabs require **9N to 11N (99.9999999%–99.999999999%)** electronic-grade single-crystal silicon—at most one stray impurity per billion to hundred-billion atoms.',
            'Equally critical is **single crystallinity**. If a wafer contains multiple grains (**polysilicon**), grain boundaries introduce dangling bonds that scatter carriers and cause leakage. Fabs therefore pull giant dislocation-free ingots via the **Czochralski (CZ) process**.'
          ],
          formula: {
            expression: '5 × 10²² atoms/cm³  vs.  11N (≤ 5 × 10¹¹ impurities/cm³)',
            note: 'Intentional doping spans 10¹⁵–10¹⁸ cm⁻³; background impurities must stay orders of magnitude lower so threshold voltages remain uniform.'
          }
        },
        {
          id: '02-orientation',
          heading: '3. Wafer Orientation: Why (100) Beats (111) for CMOS',
          paragraphs: [
            'The tiny notch or flat edge on a silicon wafer is not cosmetic—it marks **crystal orientation** using Miller indices, most commonly **(100)** and **(111)**.',
            'Modern CMOS logic wafers almost universally use **(100)**: first, the `(100)` plane exhibits the lowest interface trap density when oxidized with `SiO₂`, maximizing MOSFET channel mobility; second, `(100)` wafers cleave cleanly along perpendicular planes into rectangular dies.'
          ],
          callout: {
            type: 'tip',
            title: 'Did You Know: Why Are 300mm Wafers Round?',
            body: 'Because the CZ process rotates a seed crystal while pulling it from molten silicon, yielding a cylindrical ingot. Larger 300mm diameters reduce edge-die waste and pack far more chips per wafer.'
          }
        },
        {
          id: '02-oxide',
          heading: '4. Native SiO₂: Silicon’s Trump Card Over Germanium',
          paragraphs: [
            'The first 1947 transistor used germanium (Ge), which actually boasts higher carrier mobility than silicon. Why did silicon win? The decisive trump card was **thermally grown silicon dioxide (`SiO₂`)**.',
            'Heating silicon in oxygen grows a uniform, water-insoluble, chemically passivating glass layer with an ultra-clean interface—serving simultaneously as a lithography mask and a MOSFET gate insulator. Germanium’s oxide (`GeO₂`) is unstable and dissolves in water, knocking Ge out of planar IC manufacturing.'
          ]
        }
      ],
      comparisonTable: {
        title: 'Comparison of Silicon Crystal Forms in Electronics',
        headers: ['Crystal Form', 'Atomic Order', 'Carrier Mobility', 'Cost & Process', 'Primary Application'],
        rows: [
          ['Single-Crystal Si', 'Continuous long-range lattice across entire wafer', 'Highest (minimal scattering)', 'Very high (9N–11N + CZ pulling)', 'CPU, GPU, and DRAM wafer substrates'],
          ['Polysilicon', 'Many micrometer-sized crystal grains', 'Moderate (grain-boundary scattering)', 'Moderate (CVD deposition)', 'Legacy MOSFET gate electrodes, solar cells'],
          ['Amorphous Si', 'No long-range order; distorted bond angles', 'Very low (many dangling-bond traps)', 'Low (low-temp large-area deposition)', 'TFT-LCD display backplanes, thin-film sensors']
        ]
      },
      misconceptions: [
        {
          myth: 'Myth: Silicon dominates because electrons move faster in silicon than in any other semiconductor.',
          reality: 'False—Ge and GaAs have much higher mobility. Silicon wins on total system value: moderate band gap, unmatched native SiO₂ dielectric, thermal stability, and low-cost 300mm wafer scaling.'
        },
        {
          myth: 'Myth: 99.9% (3N) pure silicon is clean enough for computer chips.',
          reality: '3N purity means 1 impurity per 1,000 atoms—millions of times dirtier than intentional doping levels. Logic chips require 9N–11N purity.'
        }
      ],
      keyPoints: [
        'Silicon forms a tetrahedral diamond cubic lattice via 4 sp³ covalent bonds per atom.',
        '9N–11N single-crystal purity eliminates grain-boundary scattering and uncontrolled background carriers.',
        'A (100) wafer surface paired with thermally grown SiO₂ delivers minimal interface defects for planar MOSFETs.'
      ],
      conceptTitle: 'Pristine Lattice + Native Oxide Moat',
      conceptDesc:
        'Single-crystal silicon supplies a near-defect-free atomic stage, while thermal SiO₂ provides a reliable insulating shield—together enabling billions of uniform transistors on one die.',
      relatedLab: {
        path: '/manufacturing',
        badge: 'PROCESS LINK · WAFER FAB',
        title: 'Explore the Fab: From Quartz Sand to 300mm Wafer',
        description: 'Open the interactive Chip Manufacturing visualizer and complete these three checks:',
        ctaLabel: 'Explore Chip Manufacturing',
        tasks: [
          'Inspect "01 Purification & Crystal Growth" to see how a seed crystal pulls a single-crystal ingot.',
          'Switch to "02 Slicing & Polishing" and note why mirror-flat CMP polishing is mandatory before lithography.',
          'Compare "03 Deposition" with thermal oxidation discussed in this lesson.'
        ]
      },
      quiz: [
        {
          question: 'Why must logic ICs use single-crystal silicon substrates instead of cheaper polysilicon?',
          options: [
            'Polysilicon cannot be doped with boron or phosphorus',
            'Polysilicon contains grain boundaries with dangling bonds that scatter carriers and cause leakage',
            'Polysilicon is transparent to lithography light'
          ],
          correctIndex: 1,
          explanation: 'Grain boundaries trap and scatter carriers, causing severe threshold voltage variation and leakage across transistors.'
        },
        {
          question: 'Why do modern CMOS logic fabs prefer (100) wafers over (111) wafers?',
          options: [
            '(100) planes minimize Si/SiO₂ interface traps and cleave cleanly into rectangular dies',
            '(100) silicon atoms have 5 valence electrons',
            '(111) silicon cannot exist at room temperature'
          ],
          correctIndex: 0,
          explanation: 'Lower interface defect density on (100) improves channel carrier mobility and device reliability.'
        },
        {
          question: 'What decisive material advantage allowed silicon to beat higher-mobility germanium in planar ICs?',
          options: [
            'Silicon is the lightest element in the crust',
            'Silicon grows a dense, water-insoluble, high-quality native oxide (SiO₂), whereas GeO₂ is unstable',
            'Silicon is superconducting at room temperature'
          ],
          correctIndex: 1,
          explanation: 'Reliable thermal SiO₂ enabled planar masking, passivation, and stable MOSFET gate insulation.'
        }
      ]
    }
  },
  {
    id: '03',
    number: '03',
    stageId: 'stage-1',
    relatedGlossaryIds: ['doping', 'semiconductor'],
    zh: {
      title: 'P 型與 N 型半導體',
      eyebrow: '學習路徑 · 階段 01 · 核心基礎 03',
      readTime: '9 分鐘精讀',
      level: '載子調控',
      summary:
        '摻雜不是隨意加料，而是以百萬分之一的精密劑量改寫多數載子濃度，透過質量作用定律壓低少數載子，並決定後續電子與電洞的漂移速度與元件尺寸。',
      sections: [
        {
          id: '03-doping-scale',
          heading: '1. 百萬分之一的魔法：摻雜濃度與質量作用定律',
          paragraphs: [
            '純矽在室溫下只有 `1.5 × 10¹⁰ cm⁻³` 的載子，電阻過高無法工作。透過**摻雜（Doping）**，工程師在每立方公分 `5 × 10²²` 顆矽原子中，植入 `10¹⁵` 到 `10²⁰` 顆雜質原子——也就是每 **10 萬到 1,000 萬顆矽原子**才替換 1 顆，就足以讓導電率暴增上萬倍甚至百萬倍。',
            '奇妙的是，無論你摻入多少施體或受體，熱平衡下電子濃度 `n` 與電洞濃度 `p` 的乘積永遠維持定值，這就是半導體物理的核心公式——**質量作用定律（Mass-Action Law）**。這意味著當你用磷把電子濃度拉高到 `10¹⁷ cm⁻³` 時，電洞濃度會被自動壓低到只剩 `~2,250 cm⁻³`，讓材料呈現高度純粹的單一載子特性。'
          ],
          formula: {
            expression: 'n · p = ni²  （在 300 K 的矽中，ni² ≈ 2.25 × 10²⁰ cm⁻⁶）',
            note: '只要提高多數載子濃度，少數載子濃度就會依反比自動被抑制，讓 N 型與 P 型區的分工極度清晰。'
          }
        },
        {
          id: '03-donor-acceptor',
          heading: '2. N 型（施體）與 P 型（受體）的能量與電中性',
          paragraphs: [
            '摻入第五族元素（如磷 `P`、砷 `As`）時，5 個價電子中有 4 個參與共價鍵，第 5 顆電子只受微弱的靜電束縛，其能階（**施體能階**）距離導帶底端僅約 `0.045 eV`。室溫下幾乎 **100% 游離** 進入導帶成為自由電子，這種材料稱為 **N 型半導體**。',
            '摻入第三族元素（如硼 `B`）時，因少 1 顆電子而在價帶上方約 `0.045 eV` 處形成**受體能階**。相鄰矽原子的電子極易跳入填補空缺，等效上製造出可自由移動的**電洞（Hole）**，成為 **P 型半導體**。最重要的是：**摻雜後的晶體整體仍然維持電中性**，因為失去電子的磷離子（`P⁺`）與抓住電子的硼離子（`B⁻`）都固定在晶格上動彈不得，正負總電荷完全抵銷。'
          ]
        },
        {
          id: '03-drift-diffusion',
          heading: '3. 兩種電流機制：漂移（Drift）與擴散（Diffusion）',
          paragraphs: [
            '載子在半導體中移動主要有兩種方式：**漂移電流（Drift）**是載子在外加電場 `E` 推動下的定向移動（速度 `v = μ · E`）；**擴散電流（Diffusion）**則是載子因為「濃度不均勻」，自發從高濃度區往低濃度區擴散（不需要電場就會發生）。',
            '在矽晶格中，自由電子在導帶的遷移率（`μn ≈ 1400 cm²/V·s`）大約是價帶電洞（`μp ≈ 450 cm²/V·s`）的 **2.5～3 倍**。這個物理差距直接影響了晶片設計：為了讓 PMOS 與 NMOS 擁有相同的驅動電流，設計師通常必須把 PMOS 的通道寬度做寬約 2 倍，或利用應變矽（Strained Silicon）技術幫電洞「加速」。'
          ],
          callout: {
            type: 'engineering',
            title: '工程實務：離子佈植（Ion Implantation）與退火',
            body: '現代晶圓廠不用高溫擴散，而是像微型粒子加速器一樣，把硼或磷離子加速到數萬電子伏特精準打入晶圓特定深度（離子佈植）。撞擊會打亂矽晶格，因此隨後必須進行「快速熱退火（RTA）」，在數秒內加熱至 ~1000°C 修復晶格並活化雜質。'
          }
        }
      ],
      comparisonTable: {
        title: '本質矽、N 型矽與 P 型矽物理參數對照（300 K）',
        headers: ['材料類型', '摻雜元素（族別）', '多數載子', '少數載子', '費米能階位置', '室溫典型遷移率'],
        rows: [
          ['本質矽 (Intrinsic)', '無（純 9N–11N Si）', 'n = p ≈ 1.5×10¹⁰ cm⁻³', '—', '能隙正中央', '電子 ~1400 / 電洞 ~450'],
          ['N 型矽 (N-Type)', '磷 P、砷 As（第 V 族施體）', '自由電子 (e⁻)', '電洞 (h⁺ ≈ ni²/ND)', '向上靠近導帶 (Ec)', 'μn ≈ 1400 cm²/V·s（隨濃度略降）'],
          ['P 型矽 (P-Type)', '硼 B、鎵 Ga（第 III 族受體）', '電洞 (h⁺)', '自由電子 (e⁻ ≈ ni²/NA)', '向下靠近價帶 (Ev)', 'μp ≈ 450 cm²/V·s（較電子慢）']
        ]
      },
      misconceptions: [
        {
          myth: '誤解：N 型半導體（Negative）帶負電，P 型半導體（Positive）帶正電，用手摸會觸電。',
          reality: '兩者整體皆呈「電中性」！N 型的自由電子是原本就屬於電中性磷原子的第 5 顆電子，總質子數與總電子數完全相等；「N / P」指的是可移動多數載子的電性。'
        },
        {
          myth: '誤解：電洞是一顆真實存在於原子核外的帶正電粒子。',
          reality: '電洞其實是共價鍵「缺少電子」的空位。當鄰近價電子依序跳進空位填補時，空位看起來就像往反方向移動，在數學與物理上可等效視為帶 +q 電荷的準粒子。'
        }
      ],
      keyPoints: [
        '摻雜只需極微量（ppm～ppb 等級）即可讓矽的導電率改變數個數量級，且遵循質量作用定律 n · p = ni²。',
        '電中性原則不變：施體游離後留下固定的正離子（P⁺），受體捕獲電子後成為固定的負離子（B⁻）。',
        '矽中電子的遷移率約為電洞的 2.5～3 倍，這是 NMOS 天然比 PMOS 更容易做出高驅動電流的物理原因。'
      ],
      conceptTitle: '從載子工程走向主動元件',
      conceptDesc:
        '精準控制 N 型與 P 型區的濃度分佈與空間幾何，讓工程師能自由設計漂移與擴散路徑——這正是製造二極體與 MOSFET 的核心工藝。',
      relatedLab: {
        path: '/lab/transistor',
        badge: '實驗任務 · NMOS vs PMOS',
        title: '在電晶體模擬器驗證 P/N 摻雜配置',
        description: '開啟 MOSFET 與 CMOS 模擬器，切換元件類型來印證本課所學：',
        ctaLabel: '前往電晶體與 CMOS 模擬器',
        tasks: [
          '在「單顆 MOSFET」分頁觀察標準 NMOS：基底是 P 型、Source 與 Drain 則是重摻雜 N+ 區。',
          '思考為什麼電洞遷移率（~450）低於電子遷移率（~1400），會如何影響 CMOS 裡 PMOS 與 NMOS 的對稱設計。',
          '切換到「CMOS 反相器」分頁，觀察上拉 PMOS（P+ 通道）與下拉 NMOS（N+ 通道）如何互補配合。'
        ]
      },
      quiz: [
        {
          question: '若在純矽中摻入濃度 1 × 10¹⁷ cm⁻³ 的磷（完全游離），根據質量作用定律 n·p = ni²（ni ≈ 1.5×10¹⁰），此時少數載子「電洞」濃度約為多少？',
          options: [
            '同樣維持 1.5 × 10¹⁰ cm⁻³',
            '被大幅抑制至約 2.25 × 10³ cm⁻³',
            '同步上升到 1 × 10¹⁷ cm⁻³'
          ],
          correctIndex: 1,
          explanation: 'p = ni² / n = (2.25 × 10²⁰) / 10¹⁷ = 2.25 × 10³ cm⁻³，多數載子暴增時少數載子會被等比例壓低。'
        },
        {
          question: '關於 N 型半導體的電荷狀態，下列敘述何者正確？',
          options: [
            '整塊 N 型半導體帶有淨負電荷，因為裡面有很多自由電子',
            '整塊 N 型半導體呈電中性，因為多出的自由電子剛好與固定在晶格上的 P⁺ 離子電量抵銷',
            '摻入磷原子會讓矽原子失去質子'
          ],
          correctIndex: 1,
          explanation: '每個磷原子原本就是電中性的；捐出 1 顆自由電子後，磷原子核本身就帶著 +1 價的固定正離子，整體淨電荷為 0。'
        },
        {
          question: '為什麼在相同閘極尺寸下，NMOS 的導通電流通常大於 PMOS？',
          options: [
            '因為在矽晶格中，自由電子的遷移率（~1400）約為電洞（~450）的 2.5～3 倍',
            '因為 PMOS 沒有使用任何半導體材料',
            '因為電洞帶的電量只有電子的一半'
          ],
          correctIndex: 0,
          explanation: '導帶電子的有效質量較小、遷移率明顯高於價帶電洞，因此在相同電場下電子漂移速度更快、電流更大。'
        }
      ]
    },
    en: {
      title: 'P-type and N-type Semiconductors',
      eyebrow: 'Learning Path · Stage 01 · Core Basics 03',
      readTime: '9 min read',
      level: 'Carrier Control',
      summary:
        'Doping is not casual mixing—it uses parts-per-million precision to rewrite majority carrier density, suppress minority carriers via the mass-action law, and dictate drift velocity and CMOS transistor sizing.',
      sections: [
        {
          id: '03-doping-scale',
          heading: '1. Parts-Per-Million Magic & the Mass-Action Law',
          paragraphs: [
            'Intrinsic silicon holds only `1.5 × 10¹⁰ cm⁻³` carriers at 300 K—far too resistive for fast switching. Through **doping**, fabs implant `10¹⁵` to `10²⁰` impurity atoms into `5 × 10²²` silicon atoms per cubic centimeter—replacing just **1 atom in 100,000 to 10,000,000** boosts conductivity by orders of magnitude.',
            'Remarkably, at thermal equilibrium the product of electron density `n` and hole density `p` stays constant via the **Mass-Action Law**. Raising electrons to `10¹⁷ cm⁻³` automatically suppresses holes down to `~2,250 cm⁻³`, creating crisp single-carrier behavior.'
          ],
          formula: {
            expression: 'n · p = ni²  (In 300 K Silicon, ni² ≈ 2.25 × 10²⁰ cm⁻⁶)',
            note: 'Boosting majority carriers pushes minority carriers down proportionally, sharply defining N-type and P-type regions.'
          }
        },
        {
          id: '03-donor-acceptor',
          heading: '2. Donors, Acceptors, and Overall Charge Neutrality',
          paragraphs: [
            'Group V **donors** (Phosphorus `P`, Arsenic `As`) use 4 valence electrons for covalent bonds and hold the 5th electron loosely at a **donor level** just `~0.045 eV` below `Ec`. Nearly 100% ionize at room temperature, yielding **N-type silicon**.',
            'Group III **acceptors** (Boron `B`) introduce an **acceptor level** `~0.045 eV` above `Ev`, readily capturing valence electrons and leaving mobile **holes** (**P-type silicon**). Crucially, **both blocks remain electrically neutral overall** because ionized `P⁺` and `B⁻` atoms sit locked in the lattice, balancing all mobile charges.'
          ]
        },
        {
          id: '03-drift-diffusion',
          heading: '3. Drift vs. Diffusion Currents & Mobility Asymmetry',
          paragraphs: [
            'Carriers move in two ways: **Drift** is directional motion pushed by an electric field `E` (`v = μ · E`); **Diffusion** is spontaneous flow from high to low concentration gradients even without an electric field.',
            'In silicon, electron mobility (`μn ≈ 1400 cm²/V·s`) is roughly **2.5–3× higher** than hole mobility (`μp ≈ 450 cm²/V·s`). This physical asymmetry explains why CMOS designers historically widen PMOS channels (~2×) or apply strained silicon to balance rise and fall times.'
          ],
          callout: {
            type: 'engineering',
            title: 'Fab Process: Ion Implantation & Rapid Thermal Annealing (RTA)',
            body: 'Modern fabs accelerate boron or phosphorus ions like a miniature particle beam to embed dopants at exact depths, then flash-heat the wafer (~1000°C for seconds) in RTA to heal lattice damage and activate dopants.'
          }
        }
      ],
      comparisonTable: {
        title: 'Intrinsic vs. N-Type vs. P-Type Silicon (300 K)',
        headers: ['Type', 'Dopant (Group)', 'Majority Carrier', 'Minority Carrier', 'Fermi Level', 'Typical Mobility'],
        rows: [
          ['Intrinsic Si', 'None (9N–11N pure)', 'n = p ≈ 1.5×10¹⁰ cm⁻³', '—', 'Mid-gap', 'e⁻ ~1400 / h⁺ ~450'],
          ['N-Type Si', 'P, As (Group V Donors)', 'Free Electrons (e⁻)', 'Holes (h⁺ ≈ ni²/ND)', 'Near Conduction Band (Ec)', 'μn ≈ 1400 cm²/V·s'],
          ['P-Type Si', 'B, Ga (Group III Acceptors)', 'Holes (h⁺)', 'Electrons (e⁻ ≈ ni²/NA)', 'Near Valence Band (Ev)', 'μp ≈ 450 cm²/V·s']
        ]
      },
      misconceptions: [
        {
          myth: 'Myth: N-type silicon carries a net negative charge and P-type carries a net positive charge.',
          reality: 'Both are electrically neutral! Donor atoms bring their own protons and electrons; immobile P⁺ and B⁻ lattice ions exactly balance the mobile carriers.'
        },
        {
          myth: 'Myth: A hole is an actual positively charged subatomic particle orbiting outside the nucleus.',
          reality: 'A hole is a missing bond electron. As neighboring valence electrons hop sequentially into the gap, the vacancy shifts in reverse and behaves mathematically like a +q carrier.'
        }
      ],
      keyPoints: [
        'Trace ppm-level doping swings conductivity by orders of magnitude while obeying n · p = ni².',
        'Doped crystals remain charge-neutral because ionized donors (P⁺) and acceptors (B⁻) stay fixed in the lattice.',
        'Electrons move ~2.5–3× faster than holes in silicon, directly shaping NMOS vs. PMOS transistor sizing.'
      ],
      conceptTitle: 'Carrier Engineering Powers Active Devices',
      conceptDesc:
        'Controlling spatial profiles of N-type and P-type regions lets engineers sculpt drift and diffusion paths—forming the building blocks of diodes and MOSFETs.',
      relatedLab: {
        path: '/lab/transistor',
        badge: 'LAB CHALLENGE · NMOS vs PMOS',
        title: 'Inspect P/N Doping Architecture in the Transistor Lab',
        description: 'Launch the Transistor & CMOS Simulator and check these three details:',
        ctaLabel: 'Open Transistor & CMOS Lab',
        tasks: [
          'In the Single MOSFET tab, observe how an NMOS embeds heavy N+ Source/Drain wells inside a P-type body.',
          'Consider how the ~3× mobility gap between electrons and holes affects symmetric CMOS switching.',
          'Switch to the CMOS Inverter tab to see complementary PMOS and NMOS pull-up/pull-down action.'
        ]
      },
      quiz: [
        {
          question: 'If silicon (ni ≈ 1.5×10¹⁰ cm⁻³) is doped with 1×10¹⁷ cm⁻³ phosphorus, what is the approximate hole concentration?',
          options: [
            'Still 1.5 × 10¹⁰ cm⁻³',
            'Suppressed down to ~2.25 × 10³ cm⁻³',
            'Also rises to 1 × 10¹⁷ cm⁻³'
          ],
          correctIndex: 1,
          explanation: 'By the mass-action law p = ni² / n = (2.25 × 10²⁰) / 10¹⁷ = 2.25 × 10³ cm⁻³.'
        },
        {
          question: 'Which statement accurately describes the net electric charge of an N-type silicon block?',
          options: [
            'It has a strong net negative charge from extra free electrons',
            'It is electrically neutral because mobile electrons balance fixed P⁺ donor ions in the lattice',
            'Phosphorus doping removes protons from silicon nuclei'
          ],
          correctIndex: 1,
          explanation: 'Neutral phosphorus atoms donate an electron and become fixed P⁺ ions, keeping total net charge at zero.'
        },
        {
          question: 'Why does an NMOS transistor typically deliver higher drive current than an identically sized PMOS?',
          options: [
            'Electron mobility (~1400) in silicon is ~2.5–3× higher than hole mobility (~450)',
            'PMOS contains no semiconductor material',
            'Holes carry only half the charge of an electron'
          ],
          correctIndex: 0,
          explanation: 'Conduction-band electrons experience less effective mass and scatter less than valence-band holes, drifting faster under the same electric field.'
        }
      ]
    }
  },
  {
    id: '04',
    number: '04',
    stageId: 'stage-2',
    relatedGlossaryIds: ['diode', 'doping'],
    zh: {
      title: 'PN 接面與二極體',
      eyebrow: '學習路徑 · 階段 02 · 核心元件 04',
      readTime: '9 分鐘精讀',
      level: '元件物理',
      summary:
        '當 P 型與 N 型半導體在單晶內緊密結合，擴散與內建電場的動態平衡造就了「耗盡區」，進而衍生出指數導通的 0.7V 二極體、穩壓崩潰機制與 LED／太陽能光電轉換。',
      sections: [
        {
          id: '04-equilibrium',
          heading: '1. 擴散與內建電場的拉鋸：耗盡區如何達成平衡？',
          paragraphs: [
            '把 P 型與 N 型區做在同一塊單晶矽中，交界處會立刻發生劇烈的載子交換：N 區高濃度的電子向 P 區**擴散**，P 區的電洞向 N 區擴散。兩者在交界相遇復合後，只留下無法移動的負離子（`B⁻`）與正離子（`P⁺`）。',
            '這層沒有自由載子的區域稱為**耗盡區（Depletion Region）**，寬度通常在微米至數十奈米之間。這對正負離子層會在內部建立一個從 N 指向 P 的**內建電場（Built-in Electric Field）**，對應一個約 `0.6～0.8 V` 的**內建電位障（Vbi）**，阻止剩下的多數載子繼續擴散，達成動態平衡。'
          ]
        },
        {
          id: '04-forward',
          heading: '2. 順向偏壓與 0.7V 導通門檻的由來',
          paragraphs: [
            '當我們將電源正極接 P 型、負極接 N 型（**順向偏壓 Forward Bias**），外加電場與內建電場方向相反，直接壓低電位障高度、使耗盡區縮窄。大量多數載子得以越過接面，形成指數級暴增的電流。',
            '教科書常說「矽二極體導通電壓是 0.7 V」，但其實電流是依循**肖克萊二極體方程式（Shockley Equation）**平滑且指數成長的——只是在約 `0.6～0.7 V` 時電流恰好進入毫安培等級，看起來像一道陡峭的門檻。'
          ],
          formula: {
            expression: 'I = Is · ( exp( V / (n · VT) ) - 1 )   （室溫熱電壓 VT ≈ 25.8 mV）',
            note: '在室溫下，順向電壓每增加約 60 mV，流過理想 PN 接面的電流就會暴增 10 倍！這就是為什麼微小的電壓變化能產生巨大的開關比。'
          }
        },
        {
          id: '04-reverse-breakdown',
          heading: '3. 逆向偏壓、漏電流與「有用的崩潰」',
          paragraphs: [
            '若將正極接 N 型、負極接 P 型（**逆向偏壓 Reverse Bias**），外加電場會把電子與電洞往兩端拉走，耗盡區大幅加寬、阻障變高。此時只有極微弱的少數載子漏電流（奈安培等級的 `Is`）能通過，形同關閉的止逆閥。',
            '但如果逆向電壓大到超過極限，就會觸發**逆向崩潰**：高摻雜薄接面會發生量子穿隧的**齊納崩潰（Zener Breakdown）**；一般接面則會因載子撞擊晶格原子連鎖生出更多載子的**雪崩崩潰（Avalanche Breakdown）**。工程師刻意利用齊納崩潰的定電壓特性來做**穩壓器與晶片靜電防護（ESD）**。'
          ]
        },
        {
          id: '04-opto',
          heading: '4. 光電轉換的一體兩面：LED 與太陽能電池',
          paragraphs: [
            'PN 接面同時也是光電世界的橋樑。順偏時，注入的電子與電洞在接面復合釋放能量；若採用**直接能隙半導體**（如氮化鎵 GaN、砷化鎵 GaAs），能量會以光子形式高效射出，這就是 **LED 發光二極體**（矽是間接能隙，復合多變成熱能，無法做高效 LED）。',
            '反過來，當太陽光照射到矽 PN 接面的耗盡區時，光子激發出的電子與電洞會被**內建電場**強行拆散並掃向兩端電極，不需外加電池就能輸出直流電——這就是**太陽能電池**的發電原理。'
          ],
          callout: {
            type: 'deep-dive',
            title: '為什麼一顆晶片裡處處都是 PN 接面？',
            body: '就算在純數位 MOSFET 晶片裡，Source/Drain 的 N+ 區與 P 型基底之間天然就是 PN 接面！晶片設計時必須確保基底維持最低電位，讓這些寄生 PN 接面永遠處於「逆向偏壓」隔離狀態，否則整顆晶片就會發生短路（Latch-up 栓鎖效應）。'
          }
        }
      ],
      comparisonTable: {
        title: 'PN 接面四種偏壓狀態與物理行為總覽',
        headers: ['工作狀態', '接法', '耗盡區寬度', '電位障與電流行為', '代表應用'],
        rows: [
          ['零偏壓 (Equilibrium)', '未外接電壓', '適中（動態平衡）', '擴散電流 = 漂移電流，淨電流 = 0', '隔離寄生電容、太陽能待機'],
          ['順向偏壓 (Forward)', 'P 接正、N 接負', '變窄', '過 ~0.7V 後依指數律急遽導通', '電源整流器、LED 發光元件'],
          ['逆向偏壓 (Reverse)', 'P 接負、N 接正', '變寬', '僅剩極微弱少數載子飽和漏電流 Is', '高壓阻斷、MOSFET 井區電氣隔離'],
          ['逆向崩潰 (Breakdown)', '逆偏超過 VBR', '高電場擊穿', '齊納穿隧或雪崩倍增，電壓幾乎鎖定', '齊納穩壓二極體、IC 腳位 ESD 防護']
        ]
      },
      misconceptions: [
        {
          myth: '誤解：矽二極體在 0.69V 時完全不導電，一到 0.70V 才突然打開。',
          reality: '沒有機械開關式的垂直跳變！電流其實從 0.1V 起就依指數曲線開始上升，0.7V 只是電流大到毫安培級時工程上常用的近似估算值（Knee Voltage）。'
        },
        {
          myth: '誤解：只要發生逆向崩潰，二極體一定會當場燒毀。',
          reality: '崩潰本身是可逆的物理現象！只要外部電路有限流電阻避免過熱，齊納二極體與 TVS 防護元件就是靠穩定工作在逆向崩潰區來吸收突波與穩壓。'
        }
      ],
      keyPoints: [
        '耗盡區由固定不動的正負離子構成，其內建電場維持了無外加電壓時的動態平衡。',
        '順偏電流遵循 Shockley 指數方程式，室溫下每多 ~60 mV 電流放大約 10 倍。',
        '逆偏隔離特性是積體電路中隔離相鄰電晶體的重要基礎，而可控崩潰則用於穩壓與 ESD 防護。'
      ],
      conceptTitle: '耗盡區調變：從被動止逆閥到電晶體隔離牆',
      conceptDesc:
        '用外加電壓縮窄或加寬耗盡區，實現了極高的正反向電流比；這套能障調變思維也將直接延續到下一課的 MOSFET 通道控制。',
      relatedLab: {
        path: '/lab/transistor',
        badge: '過渡實驗 · JUNCTION TO MOSFET',
        title: '觀察 MOSFET 中無所不在的 PN 接面',
        description: '二極體是雙端點控制，MOSFET 則是把兩個背靠背 PN 接面加上閘極。前往電晶體模擬器觀察：',
        ctaLabel: '前往電晶體與 CMOS 模擬器',
        tasks: [
          '在 MOSFET 截面圖中找出 Source(N+)–Body(P) 與 Drain(N+)–Body(P) 這兩組 PN 接面。',
          '將 Vgs 保持在 0V，確認為何即使 Drain 加上電壓，背靠背的逆偏 PN 接面仍能牢牢阻斷電流。',
          '提升 Vgs 跨過臨界電壓 0.6V，看閘極電場如何「繞過」耗盡區阻隔，直接拉出一條導通橋樑。'
        ]
      },
      quiz: [
        {
          question: '當矽 PN 接面處於無外加電壓的熱平衡狀態時，耗盡區內部的載子與電場狀況為何？',
          options: [
            '充滿高密度自由電子，電場為零',
            '自由載子幾乎被抽空，只剩固定的 P⁺ 與 N 區 B⁻ 離子形成內建電場阻止繼續擴散',
            '電洞會無限量往 N 型區一直流下去'
          ],
          correctIndex: 1,
          explanation: '擴散復合後留下的固定正負離子建立起內建電場，與濃度差驅動的擴散力量恰好抵銷。'
        },
        {
          question: '根據 Shockley 方程式，在室溫下（300 K）理想矽二極體順向偏壓每增加約 60 mV，電流會如何變化？',
          options: [
            '線性增加一點點',
            '呈指數暴增約 10 倍',
            '完全歸零'
          ],
          correctIndex: 1,
          explanation: '因為 exp(60 mV / 25.8 mV) ≈ 10，二極體電流對順向電壓極為敏感，呈現陡峭的指數導通特性。'
        },
        {
          question: '為什麼積體電路（IC）的 I/O 接腳常會設計工作在「逆向崩潰區」的二極體？',
          options: [
            '為了讓靜電突波（ESD）來襲時能瞬間導通洩放電流並鉗位電壓，保護內部奈米電晶體不被擊穿',
            '為了把直流電變成紫外線光',
            '為了讓晶片耗電量加倍'
          ],
          correctIndex: 0,
          explanation: '可控的雪崩/齊納崩潰能在高壓突波瞬間提供低阻抗洩放路徑，把電壓鎖在安全範圍內。'
        }
      ]
    },
    en: {
      title: 'PN Junction and Diode',
      eyebrow: 'Learning Path · Stage 02 · Core Device 04',
      readTime: '9 min read',
      level: 'Device Physics',
      summary:
        'Joining P-type and N-type silicon inside a single crystal creates a depletion barrier and built-in electric field—producing exponential 0.7V diode conduction, protective reverse breakdown, and LED/solar optoelectronics.',
      sections: [
        {
          id: '04-equilibrium',
          heading: '1. Equilibrium: Diffusion vs. the Built-in Electric Field',
          paragraphs: [
            'When P-type and N-type regions meet in one crystal, electrons diffuse from N to P while holes diffuse from P to N. Recombination at the boundary leaves behind immobile negative (`B⁻`) and positive (`P⁺`) ions.',
            'This carrier-free zone is the **Depletion Region**. Its fixed ions generate an internal **built-in electric field** (pointing N → P) and barrier potential (`Vbi ≈ 0.6–0.8 V` in silicon) that halts further net diffusion at equilibrium.'
          ]
        },
        {
          id: '04-forward',
          heading: '2. Forward Bias & Where the "0.7V Knee" Comes From',
          paragraphs: [
            'Applying positive voltage to P and negative to N (**Forward Bias**) opposes the built-in field, lowering the barrier and narrowing the depletion zone so majority carriers surge across.',
            'Textbooks quote "0.7 V turn-on" for silicon diodes, yet current actually rises smoothly along the **Shockley Diode Equation**—it simply hits milliamp scales around `0.6–0.7 V`.'
          ],
          formula: {
            expression: 'I = Is · ( exp( V / (n · VT) ) - 1 )   (VT ≈ 25.8 mV at 300 K)',
            note: 'At room temperature, every ~60 mV increase in forward voltage multiplies ideal diode current by roughly 10×.'
          }
        },
        {
          id: '04-reverse-breakdown',
          heading: '3. Reverse Bias, Leakage, and Useful Breakdown',
          paragraphs: [
            'Connecting positive to N and negative to P (**Reverse Bias**) pulls carriers away, widening the depletion barrier. Only tiny minority-carrier leakage (`Is`, nanoamps) flows.',
            'Exceeding the reverse voltage limit triggers **breakdown**: **Zener breakdown** (quantum tunneling in thin, heavily doped junctions) or **Avalanche breakdown** (impact ionization). Engineers harness Zener breakdown for voltage references and **ESD chip protection**.'
          ]
        },
        {
          id: '04-opto',
          heading: '4. Two Sides of Optoelectronics: LEDs & Solar Cells',
          paragraphs: [
            'Under forward bias in **direct-bandgap semiconductors** (GaN, GaAs), recombining electrons and holes emit photons efficiently—creating **LEDs** (silicon’s indirect bandgap wastes energy mostly as heat).',
            'In reverse operation, sunlight striking a silicon PN junction generates electron-hole pairs that the **built-in electric field** sweeps apart to electrodes, producing DC power in **solar cells**.'
          ],
          callout: {
            type: 'deep-dive',
            title: 'Why Every MOSFET Chip Is Full of Hidden PN Junctions',
            body: 'The N+ Source/Drain wells inside a P-type body naturally form PN junctions! Chip designers tie the body to the lowest voltage rail so those parasitic junctions stay reverse-biased and isolated, preventing latch-up short circuits.'
          }
        }
      ],
      comparisonTable: {
        title: 'PN Junction Operating Modes',
        headers: ['Mode', 'Biasing', 'Depletion Width', 'Barrier & Current', 'Typical Use'],
        rows: [
          ['Equilibrium', '0 V applied', 'Moderate', 'Drift = Diffusion; net I = 0', 'Idle isolation'],
          ['Forward Bias', '+ to P, - to N', 'Narrowed', 'Exponential surge past ~0.7 V', 'Rectifiers, LEDs'],
          ['Reverse Bias', '+ to N, - to P', 'Widened', 'Tiny leakage Is only', 'High-voltage blocking, IC well isolation'],
          ['Breakdown', 'Reverse > VBR', 'High-field tunnel/avalanche', 'Sharp current rise at clamped voltage', 'Zener regulators, ESD clamps']
        ]
      },
      misconceptions: [
        {
          myth: 'Myth: A silicon diode conducts strictly zero current at 0.69V and snaps on at 0.70V.',
          reality: 'There is no mechanical snap! Current follows an exponential curve starting well below 0.7V; 0.7V is simply a convenient circuit-design rule of thumb at milliamp levels.'
        },
        {
          myth: 'Myth: Reverse breakdown permanently destroys any diode.',
          reality: 'Breakdown itself is reversible as long as current is limited to prevent overheating—Zener and TVS protection diodes operate safely in breakdown by design.'
        }
      ],
      keyPoints: [
        'Fixed lattice ions create the depletion region and built-in barrier that balance diffusion at zero bias.',
        'Forward current follows the Shockley exponential law, rising ~10× per ~60 mV at room temperature.',
        'Reverse-biased junctions isolate transistors on a die, while controlled breakdown powers regulators and ESD protection.'
      ],
      conceptTitle: 'Barrier Modulation: Check Valve & Isolation Wall',
      conceptDesc:
        'Modulating depletion width with external voltage achieves extreme forward-to-reverse current ratios—and lays the groundwork for MOSFET channel control.',
      relatedLab: {
        path: '/lab/transistor',
        badge: 'BRIDGE LAB · JUNCTION TO MOSFET',
        title: 'Spot the PN Junctions Inside a MOSFET',
        description: 'A MOSFET places two back-to-back PN junctions under an insulated gate. Check them live:',
        ctaLabel: 'Open Transistor & CMOS Lab',
        tasks: [
          'Locate the Source(N+)–Body(P) and Drain(N+)–Body(P) junctions in the MOSFET cross-section.',
          'Keep Vgs at 0V to see how the reverse-biased Drain-Body junction blocks current.',
          'Raise Vgs past 0.6V to watch the gate field bridge across the body with an inversion channel.'
        ]
      },
      quiz: [
        {
          question: 'At thermal equilibrium (0V bias), what keeps majority carriers from diffusing infinitely across a PN junction?',
          options: [
            'The junction contains zero ions',
            'Immobile P⁺ and B⁻ ions in the depletion zone create a built-in electric field opposing further diffusion',
            'Holes repel electrons gravitationally'
          ],
          correctIndex: 1,
          explanation: 'Fixed space-charge ions generate an internal field that exactly balances the concentration-gradient diffusion force.'
        },
        {
          question: 'According to the Shockley equation at 300 K, how does ideal forward diode current change per ~60 mV increase?',
          options: [
            'Increases slightly and linearly',
            'Multiplies by roughly 10× exponentially',
            'Drops to zero'
          ],
          correctIndex: 1,
          explanation: 'Because exp(60 mV / 25.8 mV) ≈ 10, forward diode current climbs exponentially.'
        },
        {
          question: 'Why do IC input/output pads include diodes engineered to enter reverse breakdown during voltage spikes?',
          options: [
            'To clamp high-voltage ESD surges safely to ground before thin gate oxides rupture',
            'To emit UV light from silicon',
            'To double static power consumption'
          ],
          correctIndex: 0,
          explanation: 'Controlled avalanche/Zener breakdown shunts ESD surge current while clamping the pad voltage.'
        }
      ]
    }
  },
  {
    id: '05',
    number: '05',
    stageId: 'stage-2',
    relatedGlossaryIds: ['transistor', 'cmos', 'integrated-circuit'],
    zh: {
      title: 'MOSFET：數位世界的微型開關',
      eyebrow: '學習路徑 · 階段 02 · 核心元件 05',
      readTime: '10 分鐘精讀',
      level: '核心開關',
      summary:
        'MOSFET 利用絕緣閘極的電場感應出反轉通道，劃分出截止、線性與飽和三大工作區；搭配互補式 CMOS 架構把靜態漏電壓到極低，並從平面一路微縮進化至 FinFET 與 GAAFET。',
      sections: [
        {
          id: '05-inversion',
          heading: '1. 電場感應反轉層：不耗直流電流的閘極',
          paragraphs: [
            '以最常見的 NMOS 為例：在 P 型矽基底（Body）上做出兩塊重摻雜 N+ 區作為**源極（Source）**與**汲極（Drain）**，中間上方覆蓋一層奈米級厚度的絕緣氧化層（`SiO₂` 或 High-k 介電質），最頂端則是**閘極（Gate）**。因為這層絕緣體阻隔，閘極幾乎沒有直流電流流入，純粹靠**電場**工作。',
            '當 `Vgs = 0` 時，Source 與 Drain 之間隔著 P 型基底，兩側的 PN 接面形成高牆，電流無法通過。當我們在閘極加上大於**臨界電壓（Threshold Voltage, Vth）**的正電壓時，電場會先把閘極下方的電洞推開形成耗盡區，接著吸來大量少數載子（電子），把原本 P 型表面反轉成 N 型導電層——這就是**反轉通道（Inversion Channel）**，正式打通 Source 到 Drain 的高速公路。'
          ]
        },
        {
          id: '05-regions',
          heading: '2. MOSFET 的三大工作區：截止、線性與飽和',
          paragraphs: [
            '工程師操控 `Vgs`（閘極控制開關寬度）與 `Vds`（汲極與源極間的推力電壓），會讓 MOSFET 進入三種截然不同的工作模式：',
            '• **截止區（Cutoff, `Vgs < Vth`）**：通道還沒形成，開關關閉（數位 `0`），理想電流為 0。\n• **線性區（Linear / Triode, `Vgs > Vth` 且 `Vds < Vgs - Vth`）**：通道從頭到尾完整暢通，行為像一顆受 `Vgs` 調控的可變電阻，數位開關完全導通時就停在這裡。\n• **飽和區（Saturation, `Vgs > Vth` 且 `Vds ≥ Vgs - Vth`）**：汲極端電壓過高導致通道在靠近 Drain 處被「夾斷（Pinch-off）」，電流不再隨 `Vds` 上升而暴衝，而是成為穩定的受控電流源——類比放大器最愛利用這個區間！'
          ],
          formula: {
            expression: 'ID ≈ (1/2) · μn · Cox · (W/L) · (Vgs - Vth)²   （長通道飽和區電流公式）',
            note: '電流與通道寬長比 (W/L) 成正比：把通道長度 L 縮短、或把寬度 W 加大，都能讓電晶體開關速度更快、驅動能力更強。'
          }
        },
        {
          id: '05-cmos',
          heading: '3. 為什麼現代處理器全採用互補式 CMOS？',
          paragraphs: [
            '如果只用 NMOS 搭配固定電阻做邏輯閘，當開關導通時電阻上會持續流過靜態電流，幾十億顆電晶體早就把晶片燒毀。解決方案是將 NMOS（下拉導通 `0`）與 PMOS（上拉導通 `1`）上下串接成 **CMOS（Complementary MOS）**。',
            '在穩定的高電位或低電位待機狀態下，PMOS 與 NMOS 永遠「一顆開、一顆關」，電源到接地之間沒有通路，**靜態電流趨近於零**。幾乎所有的耗電都只發生在電位翻轉瞬間對電容充放電的**動態功耗**。'
          ],
          formula: {
            expression: 'P_dynamic = α · C · V² · f',
            note: '動態功耗與工作電壓 V 的平方成正比、與時脈頻率 f 成正比！這也是為什麼處理器頻率卡在 ~5 GHz 左右撞上「功耗牆」，而手機晶片拚命把電壓降到 0.7V 以下。'
          }
        },
        {
          id: '05-scaling',
          heading: '4. 微縮極限：漏電危機、HKMG 與 FinFET / GAAFET',
          paragraphs: [
            '隨著摩爾定律把閘極長度縮到數十奈米以下，平面 MOSFET 出現兩大致命危機：第一，傳統 `SiO₂` 氧化層薄到只剩幾個原子（`< 1.2 nm`），電子會直接靠**量子穿隧**穿過閘極造成劇烈漏電，逼出 45nm 世代的 **HKMG（高介電常數金屬閘極）**，用較厚的物理氧化層換取同等電容控制力。',
            '第二，當 Source 與 Drain 靠得太近時，閘極的電場抓不住通道深處（短通道效應），導致開關關不緊。於是 22nm 世代將通道立起來變成三面被閘極包夾的 **FinFET（鰭式電晶體）**；而進入 3nm / 2nm 世代後，更演進成四面完全包覆奈米片通道的 **GAAFET（環繞閘極）**，把靜電控制力推向物理極限。'
          ],
          callout: {
            type: 'engineering',
            title: '產業解密：為什麼「3nm 製程」不是指電晶體只有 3 奈米寬？',
            body: '早期製程節點數字確實對應閘極長度，但自從進入 FinFET 時代後，「7nm、5nm、3nm」已轉變為代表整體電晶體密度與效能躍升的世代代號。現代 3nm 晶片實際的金屬閘極間距約為 45～48 奈米。'
          }
        }
      ],
      comparisonTable: {
        title: '電晶體架構微縮三部曲：Planar → FinFET → GAAFET',
        headers: ['架構世代', '閘極包覆通道面數', '主流製程節點', '解決的物理瓶頸', '核心優勢'],
        rows: [
          ['平面 MOSFET (Planar)', '1 面（僅頂部平面接觸）', '10 μm ～ 28 nm', '建立平面量產與 CMOS 低功耗架構', '結構簡單、成本最低'],
          ['鰭式電晶體 (FinFET)', '3 面（左、上、右包覆魚鰭）', '22 nm ～ 3 nm', '抑制 20nm 以下短通道漏電危機', '三面夾控大幅降低靜態漏電'],
          ['環繞閘極 (GAAFET)', '4 面（奈米片四面全包覆）', '3 nm / 2 nm 及以下', '克服 FinFET 鰭片寬度無法再縮的極限', '最強靜電控制力、可調奈米片寬度優化效能']
        ]
      },
      misconceptions: [
        {
          myth: '誤解：MOSFET 是靠「閘極電流」流進源極去觸發開關的。',
          reality: '那是雙極性電晶體（BJT）的原理！MOSFET 的閘極下方有絕緣氧化層隔開，穩態下幾乎沒有閘極直流電流；它純粹靠閘極累積電荷產生的「電場」來感應通道。'
        },
        {
          myth: '誤解：台積電 2nm 製程代表電晶體的尺寸只有 2 奈米（不到 10 顆原子寬）。',
          reality: '2nm 是世代命名代號（Equivalent Scaling），實際閘極長度約十幾奈米、閘極間距約 40+ 奈米；如果真的只有幾顆原子寬，量子穿隧效應會讓開關完全失效。'
        }
      ],
      keyPoints: [
        'MOSFET 靠閘極電場感應出反轉通道，在線性區做低阻開關、在飽和區做恆流放大。',
        'CMOS 透過 PMOS 與 NMOS 互補讓靜態功耗趨近於零，主導功耗公式為 P = αCV²f。',
        '為了對抗量子穿隧與短通道漏電，半導體產業從 SiO₂ 演進至 HKMG，並從平面走向 3D 的 FinFET 與 GAAFET。'
      ],
      conceptTitle: '電場效應與 CMOS：支撐現代算力的雙引擎',
      conceptDesc:
        '單顆 MOSFET 用電場達成近乎零靜態功耗的控制，互補式 CMOS 讓百億顆開關得以安全並存，而 3D 環繞閘極則延續了摩爾定律的微縮生命。',
      relatedLab: {
        path: '/lab/transistor',
        badge: '必做實驗 · MOSFET & CMOS LAB',
        title: '驗證三種工作區與 CMOS 互補邏輯',
        description: '現在進入電晶體與 CMOS 動態模擬器，親自完成這三個實驗驗證：',
        ctaLabel: '進入 MOSFET 與 CMOS 模擬器',
        tasks: [
          '拖動閘極電壓 Vgs 從 0V 慢慢跨越臨界電壓 0.6V，觀察耗盡區如何轉變成完整的電子反轉通道（截止區 → 導通）。',
          '在導通後調整 Vds，觀察通道夾斷（Pinch-off）與電流飽合的行為差異。',
          '切換到「CMOS 反相器」分頁，切換輸入 0 與 1，確認為何穩態時 PMOS 與 NMOS 永遠只有一顆導通。'
        ]
      },
      quiz: [
        {
          question: '當 NMOS 的閘極電壓 Vgs 小於臨界電壓 Vth 時，元件處於哪個工作區？通道狀態為何？',
          options: [
            '飽和區；通道完全夾斷但流過最大電流',
            '截止區（Cutoff）；尚未感應出反轉通道，開關處於關閉狀態',
            '線性區；電流與閘極電壓完全無關'
          ],
          correctIndex: 1,
          explanation: '當 Vgs < Vth 時，電場強度不足以吸引足夠電子形成反轉通道，Source 與 Drain 之間被 P 型基底阻隔。'
        },
        {
          question: '根據 CMOS 動態功耗公式 P = α · C · V² · f，為什麼降低供電電壓（V）比單純降頻（f）更能劇烈省電？',
          options: [
            '因為功耗與電壓的「平方（V²）」成正比，電壓降為 0.8 倍時功耗直接降為 0.64 倍',
            '因為降低電壓會讓電晶體變成超導體',
            '因為頻率 f 在公式中是分母'
          ],
          correctIndex: 0,
          explanation: '電壓在動態功耗中呈平方項影響，因此現代處理器與手機晶片極力追求低壓（~0.7V）運行。'
        },
        {
          question: '為什麼先進製程必須從 45nm 的 HKMG 一路演進到 FinFET 與 2nm 的 GAAFET？',
          options: [
            '因為平面 MOSFET 在極小尺度下會發生閘極量子穿隧漏電與短通道效應（關不緊），需要高介電材料與 3D 多面夾控通道',
            '為了讓晶圓表面變得凹凸不平比較美觀',
            '因為 GAAFET 不再需要用到矽基底'
          ],
          correctIndex: 0,
          explanation: 'HKMG 解決了超薄 SiO₂ 的閘極穿隧漏電，而 FinFET（3面）與 GAAFET（4面）強化了閘極對通道的靜電控制力，壓制短通道漏電。'
        },
        {
          question: '在互補式 CMOS 反相器中，當輸入訊號穩定為「1（高電位）」時，哪一顆電晶體導通、輸出為何？',
          options: [
            'PMOS 導通、NMOS 關閉，輸出為 1',
            'NMOS 導通將輸出拉向接地、PMOS 關閉，輸出為 0，且無靜態直通電流',
            'PMOS 與 NMOS 同時導通形成最大電流'
          ],
          correctIndex: 1,
          explanation: '高電位輸入會開啟 NMOS（接 GND）並關閉 PMOS（接 VDD），輸出邏輯 0，實現反相器功能且靜態電流趨近於零。'
        }
      ]
    },
    en: {
      title: 'MOSFET: The Microscopic Switch of the Digital World',
      eyebrow: 'Learning Path · Stage 02 · Core Device 05',
      readTime: '10 min read',
      level: 'Core Switch',
      summary:
        'MOSFETs use an insulated gate electric field to induce an inversion channel across cutoff, linear, and saturation regions—pairing into zero-static-power CMOS logic while scaling from Planar to FinFET and GAAFET.',
      sections: [
        {
          id: '05-inversion',
          heading: '1. Field-Induced Inversion: Zero DC Gate Current',
          paragraphs: [
            'In an NMOS transistor, two heavily doped N+ wells (**Source** and **Drain**) sit inside a P-type **Body**, separated from the **Gate** by a nanometer-thin insulating oxide (`SiO₂` or high-k dielectric). Because of this insulator, virtually zero DC current enters the gate; it operates purely via an **electric field**.',
            'At `Vgs = 0`, back-to-back PN junctions block current. Raising `Vgs` past the **Threshold Voltage (Vth)** repels holes beneath the gate and attracts minority electrons, inverting the P-type surface into an N-type **Inversion Channel** linking Source and Drain.'
          ]
        },
        {
          id: '05-regions',
          heading: '2. Three Operating Regions: Cutoff, Linear, Saturation',
          paragraphs: [
            'Adjusting `Vgs` and `Vds` places a MOSFET into three distinct regimes:',
            '• **Cutoff (`Vgs < Vth`)**: No inversion channel exists; switch is OFF (digital `0`).\n• **Linear / Triode (`Vgs > Vth`, `Vds < Vgs - Vth`)**: A continuous channel acts like a gate-controlled resistor—ideal for a fully ON digital switch.\n• **Saturation (`Vgs > Vth`, `Vds ≥ Vgs - Vth`)**: High `Vds` pinches off the channel near the Drain, flattening current into a voltage-controlled current source prized by analog amplifiers.'
          ],
          formula: {
            expression: 'ID ≈ (1/2) · μn · Cox · (W/L) · (Vgs - Vth)²   (Long-channel saturation)',
            note: 'Drive current scales directly with channel aspect ratio (W/L): shorter L or wider W boosts switching speed.'
          }
        },
        {
          id: '05-cmos',
          heading: '3. Why Modern Processors Rely on Complementary CMOS',
          paragraphs: [
            'Using only NMOS with pull-up resistors burns constant static current whenever ON—melting billion-transistor chips. **CMOS (Complementary MOS)** pairs a pull-up PMOS with a pull-down NMOS.',
            'In steady `0` or `1` states, one transistor is always OFF, cutting static current to near zero. Power is consumed almost exclusively during switching transitions charging and discharging load capacitances (**dynamic power**).'
          ],
          formula: {
            expression: 'P_dynamic = α · C · V² · f',
            note: 'Dynamic power scales with V² and frequency f—explaining the ~5 GHz "power wall" and why mobile chips push supply voltages below 0.7V.'
          }
        },
        {
          id: '05-scaling',
          heading: '4. Scaling Limits: Leakage, HKMG, FinFET & GAAFET',
          paragraphs: [
            'Shrinking planar MOSFETs below tens of nanometers triggered two crises: first, sub-1.2nm `SiO₂` gates leaked via **quantum tunneling**, forcing the 45nm shift to **HKMG (High-k Metal Gate)** for thicker physical barriers with high capacitance.',
            'Second, closely spaced Source and Drain weakened gate control (**short-channel effects**). At 22nm, fabs raised the channel into a 3-sided fin (**FinFET**); at 3nm/2nm, **GAAFET** nanosheets wrap the gate around all 4 sides for maximum electrostatic control.'
          ],
          callout: {
            type: 'engineering',
            title: 'Industry Mythbuster: Does "3nm" Mean a 3nm-Wide Transistor?',
            body: 'No! Since the FinFET era, node names (7nm, 5nm, 3nm) denote generational density/power/performance metrics rather than literal gate length. Modern 3nm chips actually have metal gate pitches around 45–48nm.'
          }
        }
      ],
      comparisonTable: {
        title: 'Transistor Architecture Evolution: Planar → FinFET → GAAFET',
        headers: ['Architecture', 'Gate Wrap Sides', 'Node Era', 'Bottleneck Solved', 'Key Advantage'],
        rows: [
          ['Planar MOSFET', '1 side (top only)', '10 µm – 28 nm', 'Enabled planar IC mass production & CMOS', 'Simplest fabrication, lowest cost'],
          ['FinFET', '3 sides (left, top, right)', '22 nm – 3 nm', 'Curbed sub-20nm short-channel leakage', 'Strong 3D electrostatic grip on tall fins'],
          ['GAAFET (Nanosheet)', '4 sides (full wrap-around)', '3 nm / 2 nm & beyond', 'Overcame FinFET fin-width scaling wall', 'Ultimate gate control + tunable sheet width']
        ]
      },
      misconceptions: [
        {
          myth: 'Myth: A MOSFET turns on because DC gate current flows into the source.',
          reality: 'That describes a BJT! A MOSFET gate is insulated by oxide—only capacitive charging current flows during switching, while an electric field induces the channel.'
        },
        {
          myth: 'Myth: A 2nm chip contains transistors that are literally 2 nanometers wide.',
          reality: '2nm is a marketing/generational node label. Actual gate lengths remain >10nm and gate pitches ~40+ nm to avoid catastrophic quantum tunneling.'
        }
      ],
      keyPoints: [
        'Gate electric fields induce an inversion channel across cutoff, linear (low-R switch), and saturation (current source) regions.',
        'Complementary CMOS eliminates steady-state paths, leaving dynamic switching power P = αCV²f.',
        'To fight tunneling and short-channel leakage, MOSFETs evolved from SiO₂ to HKMG, then 3D FinFET and 4-sided GAAFET.'
      ],
      conceptTitle: 'Field-Effect Switching & CMOS Efficiency',
      conceptDesc:
        'Single MOSFETs switch via electric fields with minimal gate loss, CMOS lets billions coexist without melting, and 3D wrap-around gates keep scaling alive.',
      relatedLab: {
        path: '/lab/transistor',
        badge: 'MUST-TRY LAB · MOSFET & CMOS',
        title: 'Test Operating Regions & CMOS Logic Live',
        description: 'Open the Transistor & CMOS Simulator and run these three experiments:',
        ctaLabel: 'Launch Transistor & CMOS Lab',
        tasks: [
          'Sweep Vgs across the 0.6V threshold to watch the depletion zone invert into a conducting electron channel.',
          'Vary Vds while ON to observe channel pinch-off and current saturation.',
          'Switch to the CMOS Inverter tab and toggle inputs 0/1 to confirm only one transistor conducts in steady state.'
        ]
      },
      quiz: [
        {
          question: 'When an NMOS has Vgs < Vth, which region is it in and what is the channel state?',
          options: [
            'Saturation; channel is pinched off at maximum current',
            'Cutoff; no inversion channel forms and the switch is OFF',
            'Linear; current is independent of gate voltage'
          ],
          correctIndex: 1,
          explanation: 'Below Vth, the gate field cannot invert the P-type surface, keeping Source and Drain isolated.'
        },
        {
          question: 'In P_dynamic = α · C · V² · f, why does lowering supply voltage V save power more dramatically than lowering frequency f?',
          options: [
            'Dynamic power scales with voltage squared (V²)—cutting V to 0.8× drops power to 0.64×',
            'Lower voltage makes silicon superconducting',
            'Frequency f sits in the denominator'
          ],
          correctIndex: 0,
          explanation: 'Because V is squared in CV²f, aggressive voltage scaling yields quadratic power savings.'
        },
        {
          question: 'Why did advanced nodes evolve from HKMG (45nm) to FinFET and 2nm GAAFET?',
          options: [
            'To combat gate tunneling and short-channel leakage using high-k dielectrics and 3D/4-sided gate wrap',
            'To make wafers look textured',
            'Because GAAFET eliminates silicon entirely'
          ],
          correctIndex: 0,
          explanation: 'HKMG curbed gate-oxide tunneling while 3-sided FinFETs and 4-sided GAAFETs restored electrostatic control over tiny channels.'
        },
        {
          question: 'In a CMOS inverter, when input is steady HIGH (1), which transistor conducts and what is the output?',
          options: [
            'PMOS conducts, NMOS is off, output is 1',
            'NMOS conducts (pulling output to GND), PMOS is off, output is 0 with near-zero static current',
            'Both conduct simultaneously for maximum current'
          ],
          correctIndex: 1,
          explanation: 'HIGH input turns NMOS ON and PMOS OFF, pulling output to 0 without a VDD-to-GND short.'
        }
      ]
    }
  }
];

export function getArticleById(id: string): LessonArticle | undefined {
  return learnArticles.find(article => article.id === id);
}
