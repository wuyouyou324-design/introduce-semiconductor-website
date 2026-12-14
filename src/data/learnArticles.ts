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
  },
  {
    id: '06',
    number: '06',
    stageId: 'stage-2',
    relatedGlossaryIds: ['cmos', 'logic-gate', 'transistor'],
    zh: {
      title: '從 CMOS 反相器到布林邏輯閘',
      eyebrow: '學習路徑 · 階段 02 · 電路邏輯 06',
      readTime: '9 分鐘精讀',
      level: '電路拓撲',
      summary:
        '單顆 MOSFET 只是電子開關；把 PMOS 上拉與 NMOS 下拉依布林對偶規則組裝，就能誕生靜態零耗電的 CMOS 邏輯閘。你將看懂為什麼晶片天生愛做 NAND/NOR，以及扇出電容與標準元件庫如何撐起百億電晶體設計。',
      sections: [
        {
          id: '06-duality',
          heading: '1. 上拉與下拉的對偶藝術：PMOS 與 NMOS 互補網路',
          paragraphs: [
            '在上一課的 CMOS 反相器中，上方是負責把輸出拉向高電位 `VDD`（邏輯 `1`）的 **PMOS 上拉網路（Pull-Up Network, PUN）**，下方則是負責把輸出拉向接地 `GND`（邏輯 `0`）的 **NMOS 下拉網路（Pull-Down Network, PDN）**。',
            '要把反相器擴充成多輸入邏輯閘，必須遵守一條黃金拓撲規則——**對偶原則（Duality / De Morgan’s Law）**：當下拉的 NMOS 採用「串聯（全部導通才輸出 0）」時，上拉的 PMOS 就必須採用「並聯（任一導通就輸出 1）」；反之，若 NMOS 並聯，PMOS 就必須串聯。這樣無論輸入怎麼組合，上拉與下拉網路永遠互斥，絕不會同時導通造成電源短路！'
          ],
          callout: {
            type: 'deep-dive',
            title: '為什麼不能用 NMOS 來「上拉」傳送邏輯 1？',
            body: '物理上 NMOS 只能完美傳送低電位 0，若拿來上拉 VDD，輸出最高只能升到 VDD - Vth（稱為「弱 1」）；同理 PMOS 傳送 0 時最低只到 |Vthp|（「弱 0」）。因此 CMOS 必須堅持「PMOS 專責上拉、NMOS 專責下拉」，確保滿擺幅（Rail-to-Rail）訊號。'
          }
        },
        {
          id: '06-nand-nor',
          heading: '2. 為什麼 CMOS 天生擅長 NAND / NOR，而非 AND / OR？',
          paragraphs: [
            '因為上拉（接 VDD）與下拉（接 GND）對輸入訊號天生帶有「反相」效果，CMOS 用 **4 顆電晶體** 就能直接做出 **2 輸入 NAND（反及閘）** 或 **2 輸入 NOR（反或閘）**。但如果要做正向的 **AND 閘**，工程師其實是在一顆 NAND 閘後面再串接一級反相器（NOT），總共需要 **6 顆電晶體** 並且多出一段傳播延遲！',
            '在實際標準單元設計中，**NAND 閘又比 NOR 閘更受歡迎**。原因來自矽晶體的載子遷移率差異：電子的遷移率（`μn`）約為電洞（`μp`）的 **2 到 3 倍**。NAND 閘將較慢的 PMOS「並聯」，只把較快的 NMOS「串聯」；反觀 NOR 閘把較慢的 PMOS「串聯」起來，導致上拉電阻翻倍、波形上升緩慢，若要補償速度就得把 PMOS 寬度 `W` 加倍而浪費晶片面積。'
          ]
        },
        {
          id: '06-fanout-delay',
          heading: '3. 扇出（Fan-out）、負載電容與關鍵路徑延遲',
          paragraphs: [
            '邏輯閘切換並非瞬間完成。每一級輸出都必須透過導通電晶體的等效電阻 `Req`，替後端導線電容與所有下游邏輯閘的閘極電容總和 `CL` 充放電。單一輸出端所連接的下游邏輯閘數量，稱為**扇出（Fan-out）**。',
            '當 Fan-out 過高（例如一個時脈訊號同時驅動 32 個暫存器）時，`CL` 暴增會讓充電時間線性拖長。而在像 **4 位元連鎖進位加法器（Ripple-Carry Adder）** 這樣的串接電路中，第 3 位的總和必須苦等第 0、1、2 位的進位 `Cout` 逐級算完才能穩定，這條最慢的串聯路徑就是決定晶片最高時脈頻率的**關鍵路徑（Critical Path）**。'
          ],
          formula: {
            expression: 'tp ≈ 0.69 · Req · (Cwire + Σ Cgate)',
            note: '傳播延遲 tp 與等效導通電阻 Req 及總負載電容 CL（導線電容 + 扇出閘極電容總和）成正比；Fan-out 過大時需插入緩衝器（Buffer）逐級放大驅動能力。'
          }
        },
        {
          id: '06-standard-cell',
          heading: '4. 標準元件庫（Standard Cell）：百億電晶體的樂高積木',
          paragraphs: [
            '現代手機 SoC 動輒內含超過 150 億顆電晶體，工程師不可能逐顆手繪電晶體尺寸與連線。晶圓代工廠與晶片設計公司會預先針對特定製程節點，打磨出一套經過精密電性與時序驗證的積木——**標準元件庫（Standard Cell Library）**，裡面包含不同驅動倍率（如 `X1`、`X2`、`X4`）的 `INV`、`NAND`、`NOR`、`XOR` 與正反器（`DFF`）。',
            '所有標準元件都遵守統一的「高度（Cell Height）」與上下一致的 `VDD` / `GND` 電源軌，寬度則依邏輯複雜度伸縮。如此一來，EDA 自動佈局繞線工具（Place & Route）就能像在標準格線上排磚塊一樣，把數億個邏輯閘自動擺放成整齊的列（Row）並完成多層金屬繞線。'
          ],
          callout: {
            type: 'engineering',
            title: '工程實務：任何布林函數都能只用 NAND 蓋出來',
            body: 'NAND 與 NOR 在數位邏輯中都具備「功能完備性（Universal Gate）」。早期的 Apollo 登月導航電腦（AGC）就是只用大約 5,600 顆 3 輸入 NOR 閘，一路拼出整台太空船的運算核心！'
          }
        }
      ],
      comparisonTable: {
        title: 'CMOS 基本邏輯閘拓撲、電晶體數與延遲對比表',
        headers: ['邏輯閘', '電晶體數 (2輸入)', '上拉 PUN (PMOS)', '下拉 PDN (NMOS)', '電路特性與工程選擇'],
        rows: [
          ['NOT (反相器)', '2 顆', '1 顆 PMOS', '1 顆 NMOS', '單級反相、面積最小、常作為緩衝器 Buffer'],
          ['NAND2 (反及閘)', '4 顆', '2 顆並聯', '2 顆串聯', 'CMOS 黃金主力：串聯快電子 NMOS，延遲與面積最均衡'],
          ['NOR2 (反或閘)', '4 顆', '2 顆串聯', '2 顆並聯', '串聯慢電洞 PMOS 導致上升較慢，需加大 PMOS 寬度補償'],
          ['AND2 (及閘)', '6 顆 (NAND+NOT)', '並聯 + 反相級', '串聯 + 反相級', '非原生單級，必須比 NAND 多一級傳播延遲'],
          ['OR2 (或閘)', '6 顆 (NOR+NOT)', '串聯 + 反相級', '並聯 + 反相級', '多一級反相延遲，RTL 合成常被轉換為等效 NAND/NOR 樹']
        ]
      },
      misconceptions: [
        {
          myth: '誤解：數位晶片最底層都是直接做 AND 和 OR，NAND 只是額外再加反相器。',
          reality: '完全相反！受限於 CMOS 上拉接 VDD、下拉接 GND 的物理結構，單級邏輯天生輸出反相結果。NAND 只需要 4 顆電晶體，AND 反而要 6 顆（NAND + NOT）且速度更慢。'
        },
        {
          myth: '誤解：只要輸出的電壓還是 1 和 0，一個邏輯閘後面想接幾個閘極（Fan-out）都沒差。',
          reality: '每個下游閘極的輸入端都是一顆 MOSFET 閘極電容。Fan-out 越大，前級需要充放電的總電容 CL 就越大，切換斜率變緩、傳播延遲急劇上升，嚴重時會導致時序違規（Timing Violation）。'
        }
      ],
      keyPoints: [
        'CMOS 邏輯閘透過 PMOS 上拉與 NMOS 下拉的串並聯對偶設計，實現零靜態直通電流與滿擺幅輸出。',
        '單級 CMOS 天生具備反相特性，因此 NAND / NOR 只需 4 顆電晶體；又因電子遷移率高於電洞，NAND 成為標準元件庫主力。',
        '扇出負載電容決定單閘延遲，串聯關鍵路徑限制系統時脈；標準元件庫則讓 EDA 工具能自動化組裝百億電晶體晶片。'
      ],
      conceptTitle: '從單顆開關走向可規模化的布林積木',
      conceptDesc:
        '對偶網路把 MOSFET 的電場開關轉化成任意布林運算，而標準元件庫與時序延遲模型，則讓工程師能把數十億顆電晶體像樂高一樣自動拼接成處理器。',
      relatedLab: {
        path: '/lab/logic-gates',
        badge: '必做實驗 · LOGIC GATES & ADDER LAB',
        title: '實測反相原生邏輯與 4 位元關鍵路徑延遲',
        description: '前往邏輯閘實驗室，透過以下三個操作驗證本課電路原理：',
        ctaLabel: '進入邏輯閘實驗室',
        tasks: [
          '在「單一邏輯閘」切換 NAND 與 NOR，對照真值表確認為何任一輸入為 0 即能讓 NAND 輸出 1（對應並聯 PMOS 上拉導通）。',
          '切到「串接電路與半加器」分頁，點選「AND + NOT 串接電路」，觀察正向邏輯再加反相級的兩段式結構與延遲來源。',
          '開啟「4 位元連鎖進位加減運算器」，輸入 A = 15 (1111) 與 B = 1 (0001)，追蹤進位如何從 Bit 0 一路連鎖傳遞到 Bit 3，體會 Critical Path 概念。'
        ]
      },
      quiz: [
        {
          question: '在 2 輸入 CMOS NAND 閘中，PMOS 與 NMOS 網路的正確連接方式為何？',
          options: [
            'PMOS 串聯上拉、NMOS 並聯下拉',
            'PMOS 並聯上拉、NMOS 串聯下拉（只有兩輸入皆為 1 時才下拉成 0）',
            '兩者皆並聯以減少電阻'
          ],
          correctIndex: 1,
          explanation: 'NAND 只有在 A=1 且 B=1 時輸出 0，因此需要兩顆 NMOS 串聯下拉；只要任一輸入為 0，並聯的 PMOS 就會導通將輸出上拉為 1。'
        },
        {
          question: '為什麼 CMOS 電路設計通常偏好使用 NAND 閘，而非把 NOR 閘或正向 AND 閘當主力？',
          options: [
            '因為 NAND 只需 4 顆電晶體（比 AND 少 2 顆），且是把遷移率較高的 NMOS 串聯、較慢的 PMOS 並聯',
            '因為 NOR 閘無法在矽晶圓上製造',
            '因為 NAND 閘不需要接 VDD 電源'
          ],
          correctIndex: 0,
          explanation: 'AND 需要 6 顆電晶體且多一級延遲；NOR 則把遷移率低 2～3 倍的 PMOS 串聯導致上升延遲較差，因此 NAND 綜合效率最佳。'
        },
        {
          question: '當一個反相器的扇出（Fan-out）從 1 個下游閘增加到 16 個下游閘時，會發生什麼物理現象？',
          options: [
            '總負載電容 CL 大幅增加，充放電時間變長導致傳播延遲 tp 上升',
            '因為電晶體並聯，輸出電壓會變成 16 倍',
            '靜態功耗會變成負數'
          ],
          correctIndex: 0,
          explanation: '根據 tp ≈ 0.69 · Req · (Cwire + Σ Cgate)，下游閘極數量增加會直接疊加負載電容，拖慢訊號切換速度。'
        },
        {
          question: '為什麼晶圓廠與 EDA 工具需要「標準元件庫（Standard Cell Library）」？',
          options: [
            '讓所有邏輯閘具備統一高度與電源軌介面，使 EDA 工具能自動完成億萬級電晶體的擺放與繞線',
            '為了讓所有邏輯閘都只能跑在 1 Hz 時脈',
            '因為標準元件完全不需要經過微影曝光'
          ],
          correctIndex: 0,
          explanation: '標準化的細胞高度、電源軌與預先驗證的時序模型，是現代自動化晶片設計（Place & Route）的基礎。'
        }
      ]
    },
    en: {
      title: 'From CMOS Inverters to Boolean Logic Gates',
      eyebrow: 'Learning Path · Stage 02 · Circuit Logic 06',
      readTime: '9 min read',
      level: 'Circuit Topology',
      summary:
        'A single MOSFET is just one switch; pairing pull-up PMOS and pull-down NMOS networks via Boolean duality builds zero-static-power logic gates. Discover why CMOS favors NAND/NOR, how fan-out slows critical paths, and how standard cells scale to billions of transistors.',
      sections: [
        {
          id: '06-duality',
          heading: '1. Pull-Up & Pull-Down Duality: Complementary CMOS Networks',
          paragraphs: [
            'In a CMOS inverter, the upper **Pull-Up Network (PUN)** uses PMOS transistors to pull the output to `VDD` (`1`), while the lower **Pull-Down Network (PDN)** uses NMOS transistors to pull the output to `GND` (`0`).',
            'To scale into multi-input gates, CMOS obeys **De Morgan’s duality**: whenever NMOS devices are placed in **series** in the PDN, their corresponding PMOS devices must sit in **parallel** in the PUN—and vice versa. This ensures the two networks are mutually exclusive so VDD never shorts to GND in steady state.'
          ],
          callout: {
            type: 'deep-dive',
            title: 'Why Can’t NMOS Pull Up to a Clean Logic 1?',
            body: 'An NMOS passes 0 perfectly but suffers a threshold drop when pulling high (max VDD - Vth, a "weak 1"). Conversely, PMOS passes 1 cleanly but stops at |Vthp| when pulling low. Dedicated PMOS pull-up + NMOS pull-down guarantees full rail-to-rail swing.'
          }
        },
        {
          id: '06-nand-nor',
          heading: '2. Why CMOS Excels at NAND / NOR Instead of AND / OR',
          paragraphs: [
            'Because pulling to VDD or GND naturally inverts input logic, CMOS builds a **2-input NAND** or **2-input NOR** with just **4 transistors** in one stage. Building a non-inverting **AND** gate actually requires a NAND followed by an inverter—costing **6 transistors** and an extra stage of delay!',
            'Between the two, **NAND is strongly preferred over NOR**. Electron mobility (`μn`) in silicon is **2–3× higher** than hole mobility (`μp`). A NAND gate puts fast NMOS in series and slow PMOS in parallel, whereas a NOR gate stacks slow PMOS in series—doubling pull-up resistance unless PMOS widths are widened at the expense of silicon area.'
          ]
        },
        {
          id: '06-fanout-delay',
          heading: '3. Fan-Out Load Capacitance & Critical Path Delay',
          paragraphs: [
            'Logic transitions are never instantaneous. Each driving gate must charge or discharge the downstream wire capacitance plus every connected input gate capacitance through its on-resistance `Req`. The number of downstream gate inputs driven by one output is its **Fan-out**.',
            'High fan-out inflates load capacitance `CL` and slows switching linearly. In multi-stage structures like a **4-bit Ripple-Carry Adder**, bit 3 cannot finalize its sum until carries ripple sequentially from bits 0, 1, and 2—making this longest chain the **Critical Path** that caps maximum clock frequency.'
          ],
          formula: {
            expression: 'tp ≈ 0.69 · Req · (Cwire + Σ Cgate)',
            note: 'Propagation delay tp scales with driver resistance Req and total capacitive load (interconnect + sum of fan-out gate capacitances). Heavy loads require buffer trees to restore fast edge rates.'
          }
        },
        {
          id: '06-standard-cell',
          heading: '4. Standard Cell Libraries: LEGO Bricks for Billion-Transistor Chips',
          paragraphs: [
            'With modern SoCs packing 15+ billion transistors, engineers cannot hand-draw individual FETs. Foundries and design teams pre-characterize a **Standard Cell Library** containing `INV`, `NAND`, `NOR`, `XOR`, and flip-flops (`DFF`) across drive strengths (`X1`, `X2`, `X4`).',
            'Every standard cell shares a uniform height and aligned `VDD` / `GND` power rails, varying only in width. This standardization lets automated EDA **Place & Route** tools snap hundreds of millions of logic gates into neat rows and wire them automatically.'
          ],
          callout: {
            type: 'engineering',
            title: 'Engineering Trivia: Apollo Guidance Computer & Universal Gates',
            body: 'Both NAND and NOR are functionally complete (universal gates). NASA’s Apollo Guidance Computer built its entire flight processor out of roughly 5,600 identical 3-input NOR gates!'
          }
        }
      ],
      comparisonTable: {
        title: 'CMOS Basic Gate Topology, Transistor Count & Delay Comparison',
        headers: ['Logic Gate', 'Transistors (2-in)', 'Pull-Up (PMOS)', 'Pull-Down (NMOS)', 'Design Characteristics'],
        rows: [
          ['NOT (Inverter)', '2T', '1 PMOS', '1 NMOS', 'Single-stage inversion; smallest footprint; used as buffers'],
          ['NAND2', '4T', '2 in parallel', '2 in series', 'CMOS workhorse: fast series NMOS, balanced speed & area'],
          ['NOR2', '4T', '2 in series', '2 in parallel', 'Series slow PMOS degrades rise time unless upsized'],
          ['AND2', '6T (NAND+INV)', 'Parallel + INV', 'Series + INV', 'Requires 2 stages, adding area and propagation delay'],
          ['OR2', '6T (NOR+INV)', 'Series + INV', 'Parallel + INV', '2-stage delay; synthesis tools convert into NAND/NOR trees']
        ]
      },
      misconceptions: [
        {
          myth: 'Myth: Chips naturally build AND and OR gates first, and add bubbles to make NAND or NOR.',
          reality: 'It is the reverse! CMOS pull-up/pull-down physics naturally inverts, so NAND and NOR take 4 transistors while AND and OR take 6 transistors and extra delay.'
        },
        {
          myth: 'Myth: Fan-out does not affect speed as long as voltage stays digital 0 or 1.',
          reality: 'Every downstream gate input adds capacitive load Cgate. High fan-out forces the upstream driver to charge a much larger capacitor, directly increasing propagation delay.'
        }
      ],
      keyPoints: [
        'Complementary series/parallel duality between PMOS and NMOS prevents static short-circuit current while delivering full rail-to-rail swing.',
        'CMOS natively builds inverting gates (4T NAND/NOR); higher electron mobility makes NAND the standard-cell favorite.',
        'Fan-out capacitance governs gate delay, ripple-carry chains set critical paths, and Standard Cells allow EDA tools to automate billion-gate layouts.'
      ],
      conceptTitle: 'Scaling Switches into Automated Boolean Building Blocks',
      conceptDesc:
        'Duality turns MOSFET switches into universal logic gates, while standardized cells and RC delay models enable EDA automation across billions of transistors.',
      relatedLab: {
        path: '/lab/logic-gates',
        badge: 'MUST-TRY LAB · LOGIC GATES & ADDER',
        title: 'Inspect Native Inversion & 4-Bit Ripple-Carry Delay',
        description: 'Open the Logic Gates Lab and run these three circuit checks:',
        ctaLabel: 'Launch Logic Gates Lab',
        tasks: [
          'In Single Gate mode, test NAND and NOR truth tables to verify how any 0 input turns on parallel PMOS pull-up in a NAND gate.',
          'Switch to Cascaded Circuits and select AND + NOT to visualize why non-inverting logic adds extra stage latency.',
          'Open the 4-Bit Ripple Carry Adder and test A = 15 (1111) + B = 1 (0001) to trace how carry ripples across all 4 stages along the critical path.'
        ]
      },
      quiz: [
        {
          question: 'How are PMOS and NMOS transistors arranged inside a 2-input CMOS NAND gate?',
          options: [
            'Series PMOS pull-up and parallel NMOS pull-down',
            'Parallel PMOS pull-up and series NMOS pull-down (output pulls low only when both inputs are 1)',
            'Both networks in parallel to minimize resistance'
          ],
          correctIndex: 1,
          explanation: 'NAND outputs 0 only when both A=1 and B=1 (series NMOS), while either input at 0 turns on a parallel PMOS to pull high.'
        },
        {
          question: 'Why do CMOS standard cell libraries favor NAND gates over NOR or AND gates?',
          options: [
            'NAND uses only 4 transistors (vs. 6 for AND) and puts faster electron-conducting NMOS in series instead of slow PMOS',
            'NOR gates cannot be etched on silicon wafers',
            'NAND gates require no power supply'
          ],
          correctIndex: 0,
          explanation: 'AND costs 6T and two stages; NOR stacks slow PMOS in series, whereas NAND stacks faster NMOS and keeps PMOS in parallel.'
        },
        {
          question: 'What happens to propagation delay when a gate drives a much larger Fan-out (e.g., 16 inputs instead of 1)?',
          options: [
            'Total capacitive load CL rises proportionally, slowing charge/discharge transitions and increasing tp',
            'Output voltage multiplies by 16×',
            'Static leakage turns negative'
          ],
          correctIndex: 0,
          explanation: 'Per tp ≈ 0.69 · Req · (Cwire + Σ Cgate), every added gate input increases capacitive load and lengthens delay.'
        },
        {
          question: 'What problem do Standard Cell Libraries solve for modern billion-transistor chip design?',
          options: [
            'Uniform cell height and aligned power rails let EDA Place & Route tools assemble millions of gates automatically',
            'They lock every processor to a 1 Hz clock',
            'They eliminate the need for lithography'
          ],
          correctIndex: 0,
          explanation: 'Pre-characterized, fixed-height standard cells turn complex layouts into automated grid placement and routing.'
        }
      ]
    }
  },
  {
    id: '07',
    number: '07',
    stageId: 'stage-2',
    relatedGlossaryIds: ['sram', 'dram', 'nand-flash'],
    zh: {
      title: '記憶體元件物理：SRAM、DRAM 與 Flash',
      eyebrow: '學習路徑 · 階段 02 · 記憶體物理 07',
      readTime: '10 分鐘精讀',
      level: '儲存元件',
      summary:
        '為什麼一顆電腦需要三種截然不同的記憶體？從鎖住雙穩態的 6T SRAM、靠微縮電容刷新記憶的 1T1C DRAM，到利用量子穿隧與百層 3D 堆疊的 NAND Flash，並看懂 AI 時代為何撞上 HBM 記憶體頻寬牆。',
      sections: [
        {
          id: '07-hierarchy',
          heading: '1. 記憶體不可能三角：為什麼不能只用一種記憶體？',
          paragraphs: [
            '理想中我們希望有一種記憶體同時「像光一樣快、容量像海洋一樣大、斷電資料還在、而且便宜到像自來水」，但半導體物理決定了速度、密度與非揮發性之間必須取捨。',
            '因此電腦演化出嚴謹的**記憶體階層（Memory Hierarchy）**：最靠近算術運算單元（ALU）的 L1/L2/L3 快取由極速的 **SRAM** 坐鎮；存放執行中程式與資料的主記憶體交給高密度低成本的 **DRAM**；而作業系統與龐大模型權重則永久保存在斷電不消失的 **NAND Flash**（SSD）。'
          ]
        },
        {
          id: '07-sram',
          heading: '2. 6T SRAM：交叉耦合雙穩態與 CPU 快取之王',
          paragraphs: [
            '每儲存 1 個位元，標準 **6T SRAM** 動用了多達 **6 顆 MOSFET**：核心由兩組首尾相接（交叉耦合）的 CMOS 反相器（4 顆電晶體）組成一個**雙穩態正反器（Bistable Latch）**——只要左邊輸出 `1`，右邊就被鎖死在 `0`；右邊的 `0` 又回頭把左邊穩穩鎖在 `1`。另外 2 顆稱為存取電晶體（Access FET），由字元線 `WL` 控制並連接雙位元線 `BL` / `BLB`。',
            '因為內部有電源主動維持雙穩態電位，SRAM **不需要定期刷新（Static）**，讀取延遲可低至 **0.5～2 奈秒**，能完美跟上 5 GHz CPU 的節奏。但代價是面積龐大——一顆 6T SRAM 單元佔用的矽面積往往是 DRAM 的十幾倍，因此蘋果 M 系列或伺服器 CPU 上百 MB 的快取就佔掉了晶片面積的一大塊。'
          ]
        },
        {
          id: '07-dram',
          heading: '3. 1T1C DRAM：微縮電容漏電與 64 ms 刷新機制',
          paragraphs: [
            '為了大幅壓低單一位元成本，**DRAM（動態隨機存取記憶體）** 把結構極簡化為 **1 顆存取電晶體 + 1 顆儲存電容（1T1C）**：電容充飽電荷代表 `1`，放空代表 `0`。透過把電容做成高深寬比的深溝槽或立體圓筒堆疊，DRAM 的記憶密度比 SRAM 高出一個數量級。',
            '然而世界上沒有不漏水的容器。微小的電容（約 `25–30 fF`）會不斷透過電晶體的次臨界漏電流與 PN 接面漏電慢慢放光電荷！因此記憶體控制器必須每隔 **約 64 毫秒（ms）** 就把所有資料讀出來重新充電寫回一次，這就是 **Refresh（刷新）**；而且 DRAM 讀取本身會讓電容電荷與位元線均分而遭到破壞（**破壞性讀取**），每次讀完都必須由感測放大器立刻寫回。'
          ],
          formula: {
            expression: 't_retention ≈ (Cs · ΔV) / I_leakage',
            note: '電容資料保留時間與電容量 Cs 成正比、與漏電流 I_leakage 成反比；溫度越高漏電越快，伺服器高溫時甚至得把刷新週期縮短至 32 ms，耗費額外電力與頻寬。'
          }
        },
        {
          id: '07-flash-hbm',
          heading: '4. 3D NAND 量子穿隧與 AI 時代的「記憶體牆」危機',
          paragraphs: [
            '**NAND Flash** 追求斷電後資料依然能保存十年以上（非揮發性）。它的核心是在電晶體閘極與通道之間，夾入一層被絕緣氧化層上下包圍的**浮閘（Floating Gate）**或現代 3D NAND 常用的**電荷捕捉氮化矽層（Charge Trap Nitride）**。寫入時在控制閘施加高電壓（~20V），強迫電子利用 **Fowler-Nordheim（FN）量子穿隧效應** 穿過薄氧化層並被鎖在裡面，進而改變電晶體的臨界電壓 `Vth`，甚至能透過精準控制電子數量在單一單元儲存 3 位元（TLC）或 4 位元（QLC）。',
            '為了突破平面微縮極限，現代 NAND Flash 已全面轉為垂直蓋摩天大樓的 **3D NAND**，將記憶單元向上堆疊超過 **200～300 層**。而在 AI 訓練與大型語言模型推理時代，GPU 的算力每兩年翻倍，傳統插槽式 DDR DRAM 的資料傳輸頻寬卻遠遠跟不上，形成所謂的 **記憶體牆（Memory Wall）**。這正是為什麼頂級 AI GPU 旁邊必須直接緊貼堆疊多顆 **HBM（High Bandwidth Memory，高頻寬記憶體）**，透過數千條垂直 TSV 導線實現每秒數 TB 的驚人頻寬！'
          ],
          callout: {
            type: 'engineering',
            title: 'AI 時代瓶頸解密：為什麼 GPU 算力爆表卻常在「等資料」？',
            body: '生成式 AI 推論（Token Generation）屬於高度記憶體頻寬受限（Memory-Bandwidth Bound）的工作，每產生一個字都要把數十 GB 模型參數從記憶體搬進核心。HBM 把 8 到 12 層 DRAM 晶粒垂直堆疊，透過超寬 1024-bit 匯流排直接鋪在矽中介層上，正是為了解開這道頻寬死結。'
          }
        }
      ],
      comparisonTable: {
        title: '三大半導體記憶體物理結構與特性對比表：SRAM vs DRAM vs NAND Flash',
        headers: ['比較維度', 'SRAM（靜態隨機記憶體）', 'DRAM（動態隨機記憶體）', 'NAND Flash（快閃記憶體）'],
        rows: [
          ['單一位元結構', '6 顆電晶體 (6T 雙穩態正反器)', '1 顆電晶體 + 1 顆電容 (1T1C)', '1 顆電荷捕捉 / 浮閘電晶體 (可 3D 堆疊)'],
          ['儲存物理機制', '交叉耦合反相器正回授鎖住電位', '微縮電容儲存電荷 Q = C·V', 'FN 量子穿隧將電子鎖在絕緣陷阱層改變 Vth'],
          ['讀寫存取速度', '極快（~0.5 – 2 ns）', '中等（~10 – 50 ns）', '較慢（讀取 ~數十 μs，寫入/抹除 ms 級）'],
          ['密度與每 GB 成本', '最低密度、成本最昂貴', '高密度、成本適中', '極高密度（200+ 層 3D）、每 GB 最便宜'],
          ['揮發性與刷新', '揮發性（斷電即失，供電時免刷新）', '揮發性（漏電需每 ~64 ms 刷新，破壞性讀取）', '非揮發性（斷電可保存資料數年至十年）'],
          ['主要系統角色', 'CPU / GPU 晶片內建 L1 / L2 / L3 快取', '電腦主記憶體 (DDR5) 與 AI HBM 高頻寬記憶體', 'SSD 固態硬碟、手機快閃儲存']
        ]
      },
      misconceptions: [
        {
          myth: '誤解：DRAM 叫做「動態」記憶體，所以讀寫速度比「靜態」SRAM 還快。',
          reality: '恰恰相反！「Dynamic（動態）」指的是電容電荷會不斷漏掉，必須動態刷新維持；「Static（靜態）」指的是只要不斷電資料就會穩穩鎖住。SRAM 實際速度比 DRAM 快約 20～100 倍！'
        },
        {
          myth: '誤解：NAND Flash 靠磁力儲存資料，所以跟機械硬碟一樣斷電不會消失。',
          reality: 'Flash 完全沒有磁性！它依然是純粹的矽基 MOSFET，只是透過量子穿隧把「電子電荷」囚禁在雙層絕緣體夾層中，斷電後電子翻不過絕緣高牆而實現長期保存。'
        }
      ],
      keyPoints: [
        '6T SRAM 利用雙穩態反相器實現亞奈秒級極速存取與免刷新，但 6 顆電晶體面積龐大，專供 CPU/GPU 內部快取。',
        '1T1C DRAM 以單電晶體配電容換取極高密度與低成本，但電容漏電迫使系統週期性刷新與讀取寫回。',
        'NAND Flash 靠量子穿隧囚禁電荷達成非揮發性與 3D 百層堆疊；而 AI 時代的記憶體牆則推動 DRAM 走向 3D 堆疊的 HBM 架構。'
      ],
      conceptTitle: '從高速運算邏輯走向分層記憶與頻寬革命',
      conceptDesc:
        '電晶體不只會算加法，也能鎖住狀態或囚禁電荷。理解 SRAM、DRAM 與 3D NAND 的物理權衡，就能看懂現代晶片架構為何被「快取面積」與「HBM 頻寬」左右勝負。',
      relatedLab: {
        path: '/lab/logic-gates',
        badge: '概念連結 · COMBINATIONAL TO MEMORY LAB',
        title: '對照組合邏輯與雙穩態記憶積木',
        description: '回到邏輯閘實驗室，透過以下三個觀察把「布林邏輯閘」與「記憶體元件」串聯起來：',
        ctaLabel: '前往邏輯閘實驗室',
        tasks: [
          '在「單一邏輯閘」觀察 NAND 與 NOR 閘：真實的 SR 鎖存器（Latch）與 6T SRAM 本質上就是兩個交叉回饋連接的反向邏輯結構。',
          '進入「串接電路與半加器」觀察 4 位元加法器：這類「組合邏輯」不會記住上一秒的結果，必須搭配正反器或 SRAM 才能保存運算狀態。',
          '對比本課表格中 SRAM（~1 ns）與 DRAM（~30 ns）的速度差，思考為何處理器必須把昂貴的 SRAM 緊貼 ALU 製作在同一顆晶粒內。'
        ]
      },
      quiz: [
        {
          question: '為什麼電腦主記憶體不用速度最快、也不需要刷新的 6T SRAM，而要改用麻煩的 1T1C DRAM？',
          options: [
            '因為每個位元 SRAM 需要 6 顆電晶體，面積比 1T1C DRAM 大上十幾倍、成本過高，無法做出數十 GB 容量',
            '因為 SRAM 斷電後資料會永久保留無法刪除',
            '因為 DRAM 不需要使用矽晶圓製造'
          ],
          correctIndex: 0,
          explanation: '6T SRAM 面積太大且單價極高，無法擔任大容量主記憶體；1T1C DRAM 犧牲部分速度並承擔刷新機制，換取高密度與低成本。'
        },
        {
          question: '為什麼 DRAM 系統每隔約 64 毫秒就必須對記憶單元執行一次 Refresh（刷新）？',
          options: [
            '為了清除快取裡的病毒',
            '因為微縮儲存電容 Cs 的電荷會隨時間透過電晶體與接面漏電流流失，且讀取過程會消耗電容電荷',
            '因為 DRAM 內部有機械轉盤需要重新定位'
          ],
          correctIndex: 1,
          explanation: '1T1C 中的電容極小，次臨界與接面漏電會讓電壓衰減，若不定期充電刷新，儲存的 1 就會退化成 0。'
        },
        {
          question: 'NAND Flash 如何在完全斷電的情況下，依然把 0 與 1 的資訊保存長達數年？',
          options: [
            '依靠高壓引發 FN 量子穿隧，將電子穿過絕緣層囚禁在浮閘或電荷捕捉層中，改變電晶體臨界電壓 Vth',
            '靠內部電池持續供電給 SRAM',
            '把矽晶圓局部熔化記錄資料'
          ],
          correctIndex: 0,
          explanation: '電子一旦被囚禁在雙層絕緣體包圍的電荷捕捉層內，常溫下無法跨越位能障壁逃逸，因此具備非揮發性。'
        },
        {
          question: '在 AI GPU 運算中，為什麼傳統 DRAM 無法滿足需求而必須改用高頻寬記憶體（HBM）？',
          options: [
            '因為 HBM 不需要供電即可運算',
            '因為 AI 模型參數極龐大，傳統匯流排頻寬撞上「記憶體牆」，HBM 透過 3D 堆疊與超寬介面大幅拉高資料吞吐率',
            '因為 HBM 屬於非揮發性記憶體，可以直接當硬碟使用'
          ],
          correctIndex: 1,
          explanation: 'HBM 本質仍是堆疊的 DRAM，但它利用 TSV 垂直堆疊與極寬介面（如 1024-bit），把記憶體頻寬提升到每秒數 TB 來餵飽 AI 核心。'
        }
      ]
    },
    en: {
      title: 'Memory Cell Physics: SRAM, DRAM, and Flash',
      eyebrow: 'Learning Path · Stage 02 · Memory Physics 07',
      readTime: '10 min read',
      level: 'Memory Devices',
      summary:
        'Why does a computer need three completely different kinds of memory? Dissect bistable 6T SRAM caches, leaking 1T1C DRAM capacitors with refresh cycles, quantum-tunneling 3D NAND Flash, and the HBM bandwidth bottleneck of the AI era.',
      sections: [
        {
          id: '07-hierarchy',
          heading: '1. The Memory Trade-Off: Why One Memory Cannot Rule Them All',
          paragraphs: [
            'Ideally, one memory would be sub-nanosecond fast, terabyte-dense, non-volatile, and dirt cheap. Semiconductor physics forbids having all four at once.',
            'Systems therefore rely on a **Memory Hierarchy**: ultra-fast **SRAM** sits right next to the CPU cores as L1/L2/L3 cache; high-density **DRAM** serves as main system memory; and non-volatile **NAND Flash** (SSD) permanently stores operating systems and multi-gigabyte AI models.'
          ]
        },
        {
          id: '07-sram',
          heading: '2. 6T SRAM: Cross-Coupled Bistability for CPU Caches',
          paragraphs: [
            'A standard **6T SRAM** cell uses **6 MOSFETs** per bit: two cross-coupled CMOS inverters (4 transistors) form a **bistable latch** whose positive feedback locks `0` and `1` indefinitely while powered, plus 2 access transistors controlled by the wordline (`WL`) linking bitlines (`BL` / `BLB`).',
            'Because internal power rails actively reinforce the stored state, SRAM needs **no refresh (Static)** and responds in **0.5–2 ns**, keeping pace with 5 GHz CPUs. The trade-off is silicon area—a 6T cell occupies over 10× the footprint of DRAM, reserving SRAM strictly for on-die caches.'
          ]
        },
        {
          id: '07-dram',
          heading: '3. 1T1C DRAM: Capacitor Leakage & 64 ms Refresh Cycles',
          paragraphs: [
            'To slash cost per bit, **DRAM (Dynamic RAM)** shrinks each cell down to **1 access transistor + 1 tiny capacitor (1T1C)**—charge equals `1`, empty equals `0`. Building vertical cylinder or trench capacitors achieves an order of magnitude higher density than SRAM.',
            'However, a `~25–30 fF` capacitor continuously leaks charge through subthreshold transistor leakage! Controllers must therefore **refresh** every row roughly every **64 ms**. Worse, reading DRAM shares the cell charge with the bitline (**destructive read**), forcing sense amplifiers to immediately write the value back.'
          ],
          formula: {
            expression: 't_retention ≈ (Cs · ΔV) / I_leakage',
            note: 'Retention time grows with cell capacitance Cs and drops rapidly as leakage current rises with temperature—forcing hot servers to refresh twice as often (32 ms).'
          }
        },
        {
          id: '07-flash-hbm',
          heading: '4. 3D NAND Quantum Tunneling & the AI "Memory Wall"',
          paragraphs: [
            '**NAND Flash** retains data for years with zero power. Between control gate and channel lies an insulated **Floating Gate** or **Charge Trap Nitride** layer. High write/erase pulses (~20V) drive electrons across the thin tunnel oxide via **Fowler-Nordheim (FN) quantum tunneling**, shifting the transistor’s threshold voltage `Vth` to encode 3 bits (TLC) or 4 bits (QLC) per cell.',
            'To bypass planar scaling limits, modern **3D NAND** stacks **200–300+ memory layers** vertically like skyscrapers. Meanwhile, in AI training and LLM inference, GPU compute grows far faster than conventional DRAM bandwidth—hitting the **Memory Wall**. That bottleneck drove **HBM (High Bandwidth Memory)**, which vertically stacks DRAM dies via TSVs over an ultra-wide 1024-bit interface right beside the GPU.'
          ],
          callout: {
            type: 'engineering',
            title: 'AI Bottleneck Explained: Why Fast GPUs Spend Time Waiting for Data',
            body: 'LLM token generation is severely memory-bandwidth bound—every generated token requires streaming tens of gigabytes of weights from memory. Stacking 8–12 DRAM dies in HBM directly on an interposer unlocks multi-terabyte-per-second bandwidth.'
          }
        }
      ],
      comparisonTable: {
        title: 'Memory Device Physics Comparison: SRAM vs DRAM vs NAND Flash',
        headers: ['Metric', 'SRAM (Static RAM)', 'DRAM (Dynamic RAM)', 'NAND Flash'],
        rows: [
          ['Cell Structure', '6 Transistors (Bistable latch)', '1 Transistor + 1 Capacitor (1T1C)', '1 Charge-Trap / Floating-Gate FET'],
          ['Storage Mechanism', 'Cross-coupled inverter feedback', 'Electric charge Q = C·V on capacitor', 'FN quantum-tunneled trapped electrons'],
          ['Access Latency', 'Ultra-fast (~0.5 – 2 ns)', 'Moderate (~10 – 50 ns)', 'Slow (tens of µs read, ms program/erase)'],
          ['Density & $/GB', 'Lowest density, highest cost', 'High density, moderate cost', 'Highest density (200+ 3D layers), lowest cost'],
          ['Volatility & Refresh', 'Volatile (no refresh needed)', 'Volatile (~64 ms refresh, destructive read)', 'Non-volatile (retains data for years)'],
          ['Primary Role', 'On-die L1 / L2 / L3 CPU & GPU caches', 'Main RAM (DDR5) & AI HBM stacks', 'SSDs, smartphones, bulk data storage']
        ]
      },
      misconceptions: [
        {
          myth: 'Myth: "Dynamic" RAM is faster than "Static" RAM because dynamic sounds more active.',
          reality: 'It is the opposite! "Dynamic" means capacitor charge leaks away and must be dynamically refreshed; "Static" means SRAM holds state stably without refresh and runs 20–100× faster than DRAM.'
        },
        {
          myth: 'Myth: SSDs (NAND Flash) store bits magnetically like miniature hard drives.',
          reality: 'Flash contains zero magnetic media—it is pure silicon MOSFET physics that traps electric charge inside an oxide-surrounded layer using quantum tunneling.'
        }
      ],
      keyPoints: [
        '6T SRAM achieves sub-nanosecond speed without refresh via bistable latches, but its 6-transistor footprint restricts it to on-chip caches.',
        '1T1C DRAM trades speed and periodic refresh cycles for an order-of-magnitude boost in density and lower cost per gigabyte.',
        'NAND Flash traps electrons via quantum tunneling for non-volatile 3D vertical storage, while the AI Memory Wall propelled DRAM toward 3D-stacked HBM.'
      ],
      conceptTitle: 'From Logic Computation to Hierarchical Memory & Bandwidth',
      conceptDesc:
        'Transistors do more than compute sums—they latch bits and trap quantum charge. Mastering SRAM, DRAM, and 3D NAND trade-offs reveals why caches and HBM dictate modern processor performance.',
      relatedLab: {
        path: '/lab/logic-gates',
        badge: 'CONCEPT BRIDGE · COMBINATIONAL TO MEMORY',
        title: 'Contrast Combinational Adders with Bistable Memory',
        description: 'Return to the Logic Gates Lab and complete these three conceptual checks:',
        ctaLabel: 'Open Logic Gates Lab',
        tasks: [
          'Inspect NAND and NOR in Single Gate mode: cross-coupling two of these 4T gates forms an SR latch, the conceptual cousin of a 6T SRAM cell.',
          'Explore the 4-Bit Adder under Cascaded Circuits and notice it is purely combinational—without SRAM or flip-flops, intermediate sums cannot be stored.',
          'Compare SRAM (~1 ns) vs. DRAM (~30 ns) in the table above to see why ALUs need on-die SRAM right beside them.'
        ]
      },
      quiz: [
        {
          question: 'Why does main system memory use 1T1C DRAM instead of faster, refresh-free 6T SRAM?',
          options: [
            '6T SRAM requires 6 transistors per bit—over 10× larger area and far too expensive for tens of gigabytes',
            'SRAM permanently locks data and cannot be overwritten',
            'DRAM does not require silicon wafers'
          ],
          correctIndex: 0,
          explanation: 'Six transistors per bit makes multi-gigabyte SRAM prohibitively huge and expensive; 1T1C DRAM delivers massive density at low cost.'
        },
        {
          question: 'Why must a DRAM controller refresh every memory row roughly every 64 ms?',
          options: [
            'To scan for software viruses',
            'Charge stored on tiny capacitors gradually leaks away through transistors and junctions, and reads are destructive',
            'Because DRAM uses spinning platters'
          ],
          correctIndex: 1,
          explanation: 'Femtofarad capacitors lose charge via subthreshold leakage; periodic refresh restores voltage levels before 1 decays into 0.'
        },
        {
          question: 'How does NAND Flash retain data for years after power is completely turned off?',
          options: [
            'High-voltage pulses push electrons via FN quantum tunneling into an insulated charge-trap or floating gate, shifting Vth',
            'A hidden coin-cell battery powers internal SRAM',
            'Lasers permanently melt silicon channels'
          ],
          correctIndex: 0,
          explanation: 'Trapped electrons cannot cross the surrounding oxide barrier at normal voltages, preserving the shifted threshold voltage without power.'
        },
        {
          question: 'What bottleneck in AI accelerators led to High Bandwidth Memory (HBM)?',
          options: [
            'HBM runs without any electrical power',
            'Compute speed outpaced traditional DRAM bandwidth (the Memory Wall); HBM stacks DRAM dies with TSVs and ultra-wide buses to feed AI cores',
            'HBM is non-volatile storage replacing SSDs'
          ],
          correctIndex: 1,
          explanation: 'HBM vertically stacks DRAM dies on an interposer with a 1024-bit+ interface, delivering multi-TB/s bandwidth to keep AI GPUs busy.'
        }
      ]
    }
  },
  {
    id: '08',
    number: '08',
    stageId: 'stage-3',
    relatedGlossaryIds: ['photolithography', 'euv', 'nanometer'],
    zh: {
      title: '黃光微影物理：DUV 到 EUV 的解析度極限',
      eyebrow: '學習路徑 · 階段 03 · 深度製程 08',
      readTime: '9 分鐘精讀',
      level: '微影光學',
      summary:
        '晶片上的百億條奈米線路都是用「光」印出來的。從瑞利準則出發，看懂 193nm 浸潤式微影與多重曝光如何把物理極限壓榨到極致，以及 13.5nm EUV 為什麼必須拋棄玻璃透鏡、改在真空中使用全反射布拉格鏡面。',
      sections: [
        {
          id: '08-rayleigh',
          heading: '1. 瑞利準則（Rayleigh Criterion）：決定微縮極限的三個旋鈕',
          paragraphs: [
            '黃光微影（Photolithography）就像用超高精密度的投影機，把光罩上的電路圖案縮小投影到塗滿光阻劑的晶圓上。光學繞射極限決定了能印出的最小線寬（Critical Dimension, `CD`），核心物理公式就是**瑞利準則**。',
            '想印出更小的線寬，工程師只有三個手段：把製程因子 `k₁` 壓低（透過光學鄰近修正 OPC 等解析度增強技術，物理極限是 `0.25`）、放大鏡頭數值孔徑 `NA`、或直接縮短光源波長 `λ`。但放大 `NA` 會讓焦深（Depth of Focus, `DOF`）以 `1/NA²` 急劇變淺，晶圓稍微不平就會失焦！'
          ],
          formula: {
            expression: 'CD = k₁ · (λ / NA)   ｜   DOF = k₂ · (λ / NA²)',
            note: 'CD 為最小特徵尺寸、k₁ 為製程複雜度因子（物理下限 0.25）、λ 為曝光波長、NA 為數值孔徑；DOF 為焦深，顯示增大 NA 同時會壓縮對焦容許誤差。'
          }
        },
        {
          id: '08-duv-immersion',
          heading: '2. 193nm 浸潤式微影與多重曝光的十年奇蹟',
          paragraphs: [
            '當準分子雷射光源縮短到 `193 nm` 深紫外光（ArF DUV）後，更短的波長一度卡關十幾年。台積電林本堅博士推動的**浸潤式微影（Immersion Lithography）**在最後一顆鏡頭與晶圓之間注入一層超純水——水的折射率 `n ≈ 1.44`，等效將數值孔徑 `NA = n · sinθ` 一舉推高到 **1.35**，直接突破空氣介質 `NA < 1.0` 的天花板！',
            '搭配**多重曝光（SADP / SAQP 自對準雙重／四重圖案化）**，晶圓廠竟用 193nm 紅外級波長硬是印出 7nm 等級的細密鰭片；但代價是原本 1 道光罩就能印完的金屬層，被迫拆成 3～4 道光罩反覆沉積與蝕刻，製程時間與疊對誤差（Overlay）成本急劇膨脹。'
          ]
        },
        {
          id: '08-euv-optics',
          heading: '3. 13.5nm EUV：為何必須全真空＋布拉格全反射鏡？',
          paragraphs: [
            '為了把波長一口氣砍掉超過 14 倍，ASML 耗時二十餘年量產波長僅 **13.5 nm 的極紫外光（EUV）**。但 13.5nm 光子能量極高（~92 eV），**空氣、玻璃透鏡與幾乎所有已知物質都會把它徹底吸收**！因此 EUV 機台內部必須維持極高真空，且全程不能使用任何穿透式玻璃透鏡。',
            '取而代之的是精度高達原子等級的**布拉格多層膜反射鏡（Mo/Si Bragg Mirrors）**：在鏡面上交替鍍上約 40 層奈米厚度的鉬（Mo）與矽（Si）薄膜利用干涉反射，即便如此單片鏡面反射率仍只有約 **70%**，經過光路中十餘面反射鏡後，最終能抵達晶圓的光能只剩約 **2%～4%**。光線則靠每秒 5 萬次高功率雷射轟擊高速落下的液態錫（Sn）微滴產生電漿而來。'
          ],
          callout: {
            type: 'deep-dive',
            title: '冷知識：EUV 反射鏡的平整度有多誇張？',
            body: '如果把一面蔡司（ZEISS）EUV 反射鏡放大到整個德國國土那麼大，鏡面上最高與最低點的凹凸起伏不能超過 0.1 毫米——否則 13.5nm 光束的像差就會讓奈米線路徹底糊掉。'
          }
        },
        {
          id: '08-high-na-stochastic',
          heading: '4. High-NA EUV（0.55 NA）與隨機缺陷（Stochastic Defects）',
          paragraphs: [
            '單次曝光的 0.33 NA EUV 在邁向 2nm 以下節點時又遇到解析度極限，新一代 **High-NA EUV** 將數值孔徑從 `0.33` 提升到 **`0.55`**，讓單次曝光最小間距壓低 40%，無需重新退回昂貴的多重曝光。因為入射角變大，High-NA 系統採用特殊的「非等向縮小（Anamorphic Optics）」，在 X 與 Y 方向分別縮小 4× 與 8× 來避免反射光罩陰影遮擋。',
            '然而進入埃米（Angstrom）尺度後，真正的敵人不只是繞射，而是量子力學的**隨機缺陷（Stochastic Defects）**：由於單顆 EUV 光子能量是 DUV 的 14 倍，相同曝光劑量下光子總顆數反而少 14 倍！極少的隨機光子分佈（Photon Shot Noise）與光阻分子統計漲落，可能讓某一條線偶然少照到幾顆光子而斷線（Micro-bridge / Pinch-off），成為先進製程良率攻防的核心戰場。'
          ],
          callout: {
            type: 'engineering',
            title: '工程挑戰：光阻劑（Photoresist）的「RLS 權衡三角」',
            body: '在 EUV 時代，解析度（Resolution）、線邊緣粗糙度（LER）與靈敏度（Sensitivity）互相牽制：光阻越敏感（曝光更快省電），光子數量越少、隨機雜訊越大，越容易出現隨機橋接或斷線缺陷。'
          }
        }
      ],
      comparisonTable: {
        title: '微影世代演進對比：DUV 乾式 → 193nm 浸潤式 → EUV → High-NA EUV',
        headers: ['微影世代', '光源波長 λ', '數值孔徑 NA', '光學架構與介質', '主流應用與核心限制'],
        rows: [
          ['248nm / 193nm 乾式 DUV', '248 / 193 nm', '0.75 – 0.93', '穿透式石英玻璃透鏡（空氣介質）', '成熟製程（28nm 以上）；空氣折射率上限 1.0'],
          ['193nm 浸潤式 (193i)', '193 nm', '1.35', '鏡頭與晶圓間注入純水 (n=1.44)', '配合多重曝光推進至 7nm；光罩層數與成本暴增'],
          ['Low-NA EUV', '13.5 nm', '0.33', '極高真空＋Mo/Si 布拉格全反射鏡', '7nm / 5nm / 3nm 主力；2nm 緊密層仍需雙重曝光'],
          ['High-NA EUV', '13.5 nm', '0.55', '真空反射＋4×/8× 非等向縮小光學', '2nm / 1.4nm 節點；焦深極淺且需克服隨機光子雜訊']
        ]
      },
      misconceptions: [
        {
          myth: '誤解：EUV 就像一台超強紫外光放大鏡，把玻璃鏡片磨更亮就能印出更小的線。',
          reality: '13.5nm 光線會被任何玻璃鏡片直接吸收！EUV 機台內部完全沒有穿透式透鏡，光罩與鏡組全部都是精密多層膜「反射鏡」，而且整台光學腔必須抽成真空。'
        },
        {
          myth: '誤解：只要把波長縮短到 13.5nm，就可以無止境縮小下去，不會再有缺陷問題。',
          reality: '即使繞射極限放寬了，單顆 EUV 光子能量極高導致總光子數銳減，量子「散粒雜訊（Shot Noise）」會引發不可預測的隨機斷線與微橋接，是目前良率工程最大難題。'
        }
      ],
      keyPoints: [
        '瑞利準則 CD = k₁ · λ / NA 主宰了數十年微影微縮史：先靠純水浸潤拉高 NA 到 1.35，再靠 13.5nm EUV 把 λ 縮減 14 倍。',
        'EUV 光子會被氣體與玻璃吸收，必須透過錫電漿光源、極高真空腔與 Mo/Si 布拉格反射鏡成像。',
        'High-NA EUV（0.55 NA）延續單次曝光能力，但需克服焦深變淺與極微尺度下的隨機光子缺陷（Stochastic Defects）。'
      ],
      conceptTitle: '光子極限下的奈米雕刻術',
      conceptDesc:
        '每一次製程節點推進，背後都是光學繞射、真空多層膜反射與量子統計雜訊之間的極限拉鋸。',
      relatedLab: {
        path: '/manufacturing',
        badge: '製程對接 · MANUFACTURING VISUALIZER',
        title: '觀察光阻塗佈、微影曝光與選擇性蝕刻連動',
        description: '前往「晶片製造工藝」頁面，依序點選第 03 與第 04 階段並結合本課物理知識觀察：',
        ctaLabel: '前往晶片製造工藝',
        tasks: [
          '點選「03 沉積與光阻」，觀察光阻層如何均勻塗佈在薄膜表面，準備接收光罩投影的光子能量。',
          '切換到「04 微影與蝕刻」，觀察光線穿過光罩（或反射光罩）改變光阻溶解度後，如何將設計圖案轉印到晶圓薄膜上。',
          '思考本課的瑞利公式：若要將最小線寬 CD 再縮小 30%，在維持 13.5nm 波長不變下，NA 必須從 0.33 提升到多少？'
        ]
      },
      quiz: [
        {
          question: '根據瑞利準則 CD = k₁ · λ / NA，193nm 浸潤式微影在鏡頭與晶圓之間加入超純水的物理目的是什麼？',
          options: [
            '把鏡頭冷卻到絕對零度',
            '利用水的高折射率（n ≈ 1.44）提高等效數值孔徑 NA 至 1.35，直接縮小可印出的最小線寬 CD',
            '把矽晶圓溶解掉一層'
          ],
          correctIndex: 1,
          explanation: 'NA = n · sinθ；把空氣（n≈1）換成水（n≈1.44）能讓大角度繞射光進入鏡頭，大幅提升解析度。'
        },
        {
          question: '為什麼 13.5nm EUV 微影機必須抽成高真空，且全面捨棄玻璃透鏡改用 Mo/Si 多層膜反射鏡？',
          options: [
            '因為幾乎所有氣體（空氣）與固體材料（玻璃）都會強烈吸收 13.5nm 極紫外光',
            '因為真空中光速會加快十倍',
            '因為玻璃在室溫下會直接蒸發'
          ],
          correctIndex: 0,
          explanation: '13.5nm EUV 位於極易被物質原子內層電子吸收的波段，只能靠真空傳輸與布拉格多層膜反射鏡進行光學成像。'
        },
        {
          question: '在 EUV 與 High-NA EUV 微影中，什麼是越來越棘手的「隨機缺陷（Stochastic Defects）」？',
          options: [
            '晶圓工廠偶然停電造成的缺陷',
            '因單顆 EUV 光子能量高導致總光子數偏少，光子分佈統計漲落造成偶然斷線或相鄰線條橋接',
            '工人手動對焦失誤'
          ],
          correctIndex: 1,
          explanation: '在奈米極限下，單一微小區域只落下少數光子，量子散粒雜訊與光阻化學反應隨機性會直接產生斷線或短路的隨機缺陷。'
        }
      ]
    },
    en: {
      title: 'Photolithography Physics: DUV to EUV Limits',
      eyebrow: 'Learning Path · Stage 03 · Fab Physics 08',
      readTime: '9 min read',
      level: 'Lithography Optics',
      summary:
        'Every nanometer wire on a processor is printed with light. Starting from the Rayleigh criterion, see how 193nm water immersion and multi-patterning pushed DUV to the edge—and why 13.5nm EUV abandons glass lenses for vacuum Mo/Si Bragg mirrors.',
      sections: [
        {
          id: '08-rayleigh',
          heading: '1. The Rayleigh Criterion: Three Levers Governing Resolution',
          paragraphs: [
            'Photolithography works like an ultra-precise projection system shrinking circuit patterns from a photomask onto photoresist-coated wafers. Optical diffraction caps the smallest printable Critical Dimension (`CD`) via the **Rayleigh criterion**.',
            'Engineers have three knobs to shrink `CD`: lower process factor `k₁` using resolution enhancement like OPC (physical limit `0.25`), increase lens Numerical Aperture `NA`, or shorten wavelength `λ`. However, boosting `NA` shrinks Depth of Focus (`DOF`) as `1/NA²`, leaving almost zero tolerance for wafer tilt or unevenness.'
          ],
          formula: {
            expression: 'CD = k₁ · (λ / NA)   |   DOF = k₂ · (λ / NA²)',
            note: 'CD is minimum half-pitch feature size, k₁ is the process factor (≥0.25), λ is wavelength, and NA is numerical aperture. Raising NA shrinks CD linearly while squeezing depth of focus quadratically.'
          }
        },
        {
          id: '08-duv-immersion',
          heading: '2. 193nm Water Immersion & Multi-Patterning',
          paragraphs: [
            'After excimer lasers reached `193 nm` (ArF DUV), shorter wavelengths stalled for over a decade. Burn Lin championed **Immersion Lithography**: filling the gap between the final lens and wafer with ultrapure water (`n ≈ 1.44`) boosted effective `NA = n · sinθ` up to **1.35**, breaking the air limit of `1.0`!',
            'Combined with **multi-patterning (SADP / SAQP)**, fabs stretched 193nm light all the way down to 7nm-class fins—but splitting one metal layer into 3 or 4 sequential mask, deposition, and etch passes drove cycle times, overlay errors, and wafer costs sharply higher.'
          ]
        },
        {
          id: '08-euv-optics',
          heading: '3. 13.5nm EUV: Ultra-High Vacuum & Bragg Mirrors',
          paragraphs: [
            'To slash wavelength by over 14×, the industry spent two decades perfecting **13.5 nm Extreme Ultraviolet (EUV)** lithography. At 13.5 nm (~92 eV photons), **air, glass lenses, and almost every material absorb the light**—forcing the entire optical path into an ultra-high vacuum with zero transmissive lenses.',
            'Instead, EUV bounces off atomically flat **Mo/Si Bragg multi-layer mirrors** (~40 alternating molybdenum/silicon pairs). Even then, each mirror reflects only ~70%, leaving roughly **2–4%** of tin (`Sn`) laser-produced plasma light reaching the wafer after ~10 reflections.'
          ],
          callout: {
            type: 'deep-dive',
            title: 'Precision Scale: How Flat Is an EUV Mirror?',
            body: 'If a ZEISS EUV collector or projection mirror were scaled up to the size of Germany, its highest peak or lowest valley could not deviate by more than 0.1 millimeter—otherwise nanometer features blur out.'
          }
        },
        {
          id: '08-high-na-stochastic',
          heading: '4. High-NA EUV (0.55 NA) & Stochastic Photon Defects',
          paragraphs: [
            'Single-exposure `0.33 NA` EUV reaches its resolution wall below 2nm. Next-generation **High-NA EUV** raises `NA` to **`0.55`**, shrinking single-exposure pitch by 40% to avoid multi-patterning. To prevent mask shadowing at steeper angles, High-NA uses **anamorphic optics** with 4×/8× demagnification.',
            'At sub-nanometer scales, diffraction is no longer the sole enemy—quantum **Stochastic Defects** take center stage. Because each EUV photon carries 14× more energy than a DUV photon, a fixed exposure dose contains 14× fewer photons! Random **photon shot noise** and chemical resist fluctuations can leave gaps (pinch-offs) or accidental micro-bridges.'
          ],
          callout: {
            type: 'engineering',
            title: 'Engineering Trade-Off: The Photoresist RLS Triangle',
            body: 'Resolution, Line-Edge Roughness (LER), and Sensitivity trade off directly: making a resist faster (more sensitive) lowers the required photon count, worsening shot noise and stochastic defect rates.'
          }
        }
      ],
      comparisonTable: {
        title: 'Lithography Node Evolution: Dry DUV → 193i → EUV → High-NA EUV',
        headers: ['Generation', 'Wavelength λ', 'Numerical Aperture', 'Optical Path & Medium', 'Primary Era & Core Limit'],
        rows: [
          ['248nm / 193nm Dry DUV', '248 / 193 nm', '0.75 – 0.93', 'Refractive fused-silica lenses (air)', 'Mature nodes (≥28nm); capped by air index n = 1.0'],
          ['193nm Immersion (193i)', '193 nm', '1.35', 'Ultrapure water film (n = 1.44)', 'Stretched to 7nm via SAQP; steep mask & cost explosion'],
          ['Low-NA EUV', '13.5 nm', '0.33', 'Vacuum + Mo/Si Bragg reflective mirrors', '7nm / 5nm / 3nm workhorse; tight 2nm layers need double-patterning'],
          ['High-NA EUV', '13.5 nm', '0.55', 'Vacuum mirrors + 4×/8× anamorphic optics', '2nm / 1.4nm nodes; shallow DOF & stochastic noise limits']
        ]
      },
      misconceptions: [
        {
          myth: 'Myth: EUV works like a normal UV projector—just polish better glass lenses for smaller wires.',
          reality: 'Glass absorbs 13.5nm light instantly! EUV scanners contain zero refractive lenses; every mask and optical element is a multi-layer Bragg mirror inside a vacuum chamber.'
        },
        {
          myth: 'Myth: Once wavelength drops to 13.5nm, optical defects disappear completely.',
          reality: 'Higher photon energy means fewer total photons per dose, amplifying quantum shot noise and stochastic micro-bridging or broken lines.'
        }
      ],
      keyPoints: [
        'The Rayleigh equation CD = k₁ · λ / NA drove decades of scaling: first raising NA to 1.35 via water immersion, then dropping λ 14× to 13.5nm EUV.',
        'Because air and glass absorb EUV light, scanners require tin-plasma sources, ultra-high vacuum, and Mo/Si Bragg mirrors.',
        'High-NA EUV (0.55 NA) restores single-exposure scaling below 2nm while battling shallow depth of focus and stochastic photon noise.'
      ],
      conceptTitle: 'Sculpting Nanometers at the Quantum Photon Limit',
      conceptDesc:
        'Every advanced node balances optical diffraction, vacuum mirror engineering, and statistical photon noise.',
      relatedLab: {
        path: '/manufacturing',
        badge: 'PROCESS LINK · MANUFACTURING VISUALIZER',
        title: 'Inspect Photoresist Coating & Lithography Exposure',
        description: 'Open the Chip Manufacturing page and examine Steps 03 and 04 with these physics prompts:',
        ctaLabel: 'Explore Chip Manufacturing',
        tasks: [
          'Select Step 03 (Deposition & Photoresist) to see how light-sensitive resist coats thin films prior to exposure.',
          'Switch to Step 04 (Photolithography & Etching) to trace how mask patterns transfer into the underlying silicon layers.',
          'Apply the Rayleigh formula: if λ stays at 13.5 nm, how much does raising NA from 0.33 to 0.55 improve minimum feature resolution?'
        ]
      },
      quiz: [
        {
          question: 'In the Rayleigh equation CD = k₁ · λ / NA, why does 193nm immersion lithography place ultrapure water between the final lens and wafer?',
          options: [
            'To freeze the lens to absolute zero',
            'Water’s higher refractive index (n ≈ 1.44) boosts effective NA to 1.35, shrinking printable minimum feature size CD',
            'To dissolve away the silicon wafer'
          ],
          correctIndex: 1,
          explanation: 'Since NA = n · sinθ, replacing air (n=1) with water (n=1.44) captures wider diffraction angles and cuts minimum CD.'
        },
        {
          question: 'Why must 13.5nm EUV scanners operate in vacuum using Mo/Si Bragg mirrors instead of glass lenses?',
          options: [
            'Air and glass strongly absorb 13.5nm EUV photons, so light can only propagate in vacuum and reflect off multi-layer mirrors',
            'Light travels 10× faster in vacuum',
            'Glass evaporates at room temperature'
          ],
          correctIndex: 0,
          explanation: '13.5nm photons are absorbed by almost every gas and solid, leaving vacuum reflective Bragg optics as the only viable path.'
        },
        {
          question: 'What causes "Stochastic Defects" in EUV and High-NA EUV lithography?',
          options: [
            'Factory power outages',
            'High photon energy lowers total photon count per dose, so random shot-noise fluctuations cause missing breaks or accidental bridges',
            'Manual focusing mistakes by operators'
          ],
          correctIndex: 1,
          explanation: 'With ~14× fewer photons than DUV at equal energy dose, local statistical photon fluctuations create random line breaks or bridges.'
        }
      ]
    }
  },
  {
    id: '09',
    number: '09',
    stageId: 'stage-3',
    relatedGlossaryIds: ['etching', 'deposition', 'integrated-circuit'],
    zh: {
      title: '薄膜沉積、蝕刻與金屬互連',
      eyebrow: '學習路徑 · 階段 03 · 深度製程 09',
      readTime: '9 分鐘精讀',
      level: '沉積與互連',
      summary:
        '光刻只是畫出藍圖，真正把 2D 圖案蓋成上百層 3D 奈米摩天大樓的，是原子級精度的 ALD 沉積、垂直向下的電漿乾蝕刻，以及銅大馬士革與 CMP 平坦化——同時面對後段導線 RC 延遲反超電晶體的時代危機。',
      sections: [
        {
          id: '09-deposition',
          heading: '1. 薄膜沉積三劍客：PVD、CVD 與原子層沉積（ALD）',
          paragraphs: [
            '在晶圓上長出絕緣層、金屬阻障層或半導體薄膜，主要仰賴三大氣相沉積技術：**PVD（物理氣相沉積，如濺鍍）**利用電漿離子把金屬靶材原子撞飛到晶圓上，方向性強且純度高；**CVD（化學氣相沉積）**則是通入氣體在晶圓高溫表面反應成膜，適合大面積覆蓋較深的溝槽。',
            '但當 FinFET 魚鰭與 GAAFET 奈米片出現深寬比極高的 3D 隙縫時，PVD 與傳統 CVD 往往在溝槽口就先堆厚阻塞（階梯覆蓋率差）。這時就必須出動 **ALD（原子層沉積）**：它交替通入兩種前驅物氣體，每次只在表面進行「**自限性（Self-limiting）**」單原子層化學吸附後就自動停手、再用惰性氣體吹掃，循環一次只長約 `0.1 nm`，卻能達成近乎 **100% 的完美階梯覆蓋**，是 High-k 閘極介電質與 GAA 奈米片包覆的唯一救星！'
          ]
        },
        {
          id: '09-rie-etch',
          heading: '2. 電漿乾式蝕刻（RIE）：刻出筆直如懸崖的深溝槽',
          paragraphs: [
            '微影曝光把光阻顯影開窗後，下一步就是**蝕刻（Etching）**——把沒被光阻保護的底層薄膜挖掉。早期的**濕式化學蝕刻**把晶圓泡進酸液，雖然選擇性高且便宜，但腐蝕方向是四面八方均勻擴散的（**等向性 Isotropic**），在奈米尺度會直接把光阻底下的側壁橫向掏空（Undercut），讓線路徹底崩塌。',
            '現代先進製程全面依賴**反應性離子蝕刻（RIE，乾式電漿蝕刻）**：在低壓腔體內用射頻電漿製造帶電離子與高活性化學自由基。電場會加速離子**垂直向下物理轟擊**溝槽底部，同時自由基只對特定材料產生化學反應氣化抽走，結合「高方向性（各向異性 Anisotropic）」與「高材料選擇比」，才能把 3D NAND 數百層通道孔或 FinFET 側壁切得像刀削一樣筆直。'
          ],
          callout: {
            type: 'deep-dive',
            title: '製程絕技：側壁保護（Passivation）護城河',
            body: '在 Bosch 深矽蝕刻或高深寬比介電蝕刻中，電漿會故意在垂直側壁沉積一層奈米級高分子保護膜擋住橫向侵蝕，只讓垂直落下的高能離子敲開底部保護膜繼續往下挖。'
          }
        },
        {
          id: '09-damascene-cmp',
          heading: '3. 銅大馬士革製程（Damascene）與 CMP 鏡面平坦化',
          paragraphs: [
            '做完底部的電晶體（前段製程 FEOL）後，必須在上方蓋出 10 到 15 層以上交錯縱橫的金屬導線與垂直通孔（Via），稱為**後段互連（BEOL）**，把百億顆電晶體連成完整電路。過去使用鋁（Al）導線是「先鋪滿整片鋁，再用微影與蝕刻把不要的鋁挖掉」；但跨入銅（Cu）時代後，銅幾乎無法形成易揮發的氣體副產物，傳統乾蝕刻刻不動！',
            '工程師借鏡古代大馬士革刀鑲嵌金屬工藝，反向發明了**銅大馬士革製程（Copper Damascene）**：先在介電層（Low-k）刻出凹陷溝槽 → 用 PVD/ALD 鍍上防止銅原子擴散毒害矽晶體的阻障層（如 `TaN`）→ 用電化學電鍍把整面填滿銅 → 最後送進 **CMP（化學機械平坦化）**，像拋光機一樣配合研磨液把表面多餘的銅全部磨平，只留下嵌在溝槽裡的漂亮銅線。'
          ]
        },
        {
          id: '09-rc-delay',
          heading: '4. 摩天大樓的交通阻塞：BEOL 後段導線 RC 延遲危機',
          paragraphs: [
            '電晶體越做越小、開關越來越快，但頭頂上的金屬導線卻正在變成拖垮整顆晶片的瓶頸！當銅導線縮到十幾奈米寬時，電子不斷撞擊導線邊界與晶界造成電阻率暴增，同時導線間距極近使寄生電容 `C` 飆升。在 5nm 以下晶片中，訊號在金屬導線中爬行的 **RC 延遲（`R · C`）已經正式超越電晶體本身的切換延遲**！',
            '為了解決這場「摩天大樓交通阻塞」，產業界雙管齊下：把線間絕緣體換成多微孔的 **Low-k 低介電常數材料**降低電容 `C`；在最底層極細導線導入**鈷（Co）或釕（Ru）**減少阻障層佔比與電遷移斷線；並在 2nm / A16 世代祭出革命性的**晶背供電（BSPDN / Backside Power Delivery）**，把粗大的電源線移到矽晶圓背面，讓正面空間全數讓給訊號繞線！'
          ],
          formula: {
            expression: 'τ_wire ∝ R_wire · C_wire ∝ (ρ / (W · H)) · (ε_k / S) · L²',
            note: '導線 RC 延遲與電阻率 ρ、介電常數 ε_k 及導線長度平方 L² 成正比；線寬 W 與線距 S 一起微縮時，就算電晶體變快，導線延遲反而會大幅惡化。'
          },
          callout: {
            type: 'engineering',
            title: '為什麼一顆 3nm 晶片要做 15 層以上金屬線？',
            body: '最底層（M0–M2）導線極細但電阻大，只負責連接相鄰幾顆電晶體；越往上層（M10–M15）導線越粗厚（寬度數百奈米至微米），專門用來輸送全域時脈與大電流電源，形成類似城市巷弄接高架橋的分層交通網。'
          }
        }
      ],
      comparisonTable: {
        title: '三大薄膜沉積與兩大蝕刻製程物理特性對比表',
        headers: ['製程技術', '核心反應機制', '階梯覆蓋 / 方向性', '速率與精度', '先進製程典型角色'],
        rows: [
          ['PVD 物理氣相沉積', '電漿撞擊靶材物理濺鍍', '方向性強，深溝槽易瓶頸覆蓋差', '較快（nm/sec）', '金屬種子層 (Cu seed)、阻障層、鋁墊'],
          ['CVD 化學氣相沉積', '氣體前驅物高溫化學分解成膜', '覆蓋較佳，可填充中等溝槽', '快且適合厚膜', 'SiO₂/SiN 保護層、鎢插塞 (W plug)、層間介電'],
          ['ALD 原子層沉積', '交替通氣的自限性單原子層反應', '近 100% 完美共形包覆極深 3D 結構', '較慢（約 0.1 nm/循環）', 'HKMG 閘極氧化層、GAAFET 奈米片包覆、阻障層'],
          ['濕式化學蝕刻', '液相酸鹼化學溶解', '等向性（四面擴散易側向掏空）', '快且批次處理成本低', '大面積去光阻、整面剝離犧牲層'],
          ['RIE 電漿乾式蝕刻', '離子垂直轟擊 + 自由基化學氣化', '高度各向異性（筆直垂直側壁）', '高深寬比極精準', 'FinFET 鰭片雕刻、3D NAND 深孔、大馬士革溝槽']
        ]
      },
      misconceptions: [
        {
          myth: '誤解：只要把電晶體閘極再縮小一半，晶片跑的速度就會自動快一倍。',
          reality: '在先進節點中，電晶體雖然變快了，但頭頂上細如髮絲的金屬互連導線電阻暴增、寄生電容升高，導線 RC 延遲反而是限制整體效能與功耗的最大元兇！'
        },
        {
          myth: '誤解：做銅導線跟以前做鋁導線一樣，都是先把整片鋪滿銅再用蝕刻把多餘的切掉。',
          reality: '銅在乾式電漿中很難揮發、蝕刻不動！所以必須顛倒順序，使用「銅大馬士革製程」：先在絕緣體刻出溝槽、填滿銅，再用 CMP 把上面多餘的銅整片磨平。'
        }
      ],
      keyPoints: [
        'ALD 原子層沉積靠自限性單原子循環反應實現近 100% 階梯覆蓋，是 3D FinFET/GAAFET 與高深寬比溝槽不可或缺的核心技術。',
        'RIE 電漿乾蝕刻結合垂直離子轟擊與化學反應，避免濕蝕刻等向性掏空，才能雕出筆直的奈米溝槽。',
        '銅大馬士革與 CMP 平坦化構築了十幾層金屬互連摩天大樓，而 Low-k 材料與晶背供電（BSPDN）正是為了化解日趨嚴重的後段導線 RC 延遲。'
      ],
      conceptTitle: '從單層圖案到 3D 奈米摩天大樓的加法與減法藝術',
      conceptDesc:
        '沉積（加法）、蝕刻（減法）與 CMP（磨平）循環數百次，將平面的電晶體與上百層立體互連導線織成現代運算殿堂。',
      relatedLab: {
        path: '/manufacturing',
        badge: '製程全景 · FAB PIPELINE LAB',
        title: '串聯「沉積、蝕刻、植入與金屬化」的立體循環',
        description: '前往「晶片製造工藝」頁面，依照本課架構檢視三個關鍵製程分頁：',
        ctaLabel: '前往晶片製造工藝',
        tasks: [
          '點選「02 切片與拋光」，觀察如何透過化學機械拋光（CMP）獲得絕對平坦的基底——這項技術在後段銅大馬士革製程中每一層都要重複一次！',
          '切換到「03 沉積與光阻」與「04 微影與蝕刻」，比較薄膜生長（加法）與電漿蝕刻開窗（減法）如何交替建構出立體結構。',
          '點選「05 植入與金屬化」，觀察金屬導線如何把底部獨立的電晶體從垂直與水平方向串接起來，並思考導線越細對 RC 延遲的影響。'
        ]
      },
      quiz: [
        {
          question: '為什麼先進 GAAFET 奈米片與高深寬比 3D 結構，必須大量依賴 ALD（原子層沉積）而非只用 PVD 濺鍍？',
          options: [
            '因為 ALD 透過交替通氣的自限性單原子反應，能在極深極窄的 3D 表面達成近 100% 均勻的階梯覆蓋率',
            '因為 PVD 無法沉積任何金屬材料',
            '因為 ALD 不需要任何真空或氣體腔體'
          ],
          correctIndex: 0,
          explanation: 'ALD 每次反應只吸附單原子層並自動停止，不受溝槽深寬比與幾何遮蔽影響，能均勻包覆 3D 結構每一角落。'
        },
        {
          question: '為什麼奈米級邏輯電路的溝槽必須使用 RIE（反應性離子乾式蝕刻），而不能單靠傳統濕式酸液蝕刻？',
          options: [
            '因為濕式化學蝕刻屬於等向性（各方向均勻腐蝕），會橫向掏空光阻底下的側壁導致圖案崩壞；RIE 可靠垂直離子轟擊達成各向異性垂直蝕刻',
            '因為濕式蝕刻完全不能溶解二氧化矽',
            '因為 RIE 可以直接把矽變成銅導線'
          ],
          correctIndex: 0,
          explanation: '只有方向性極強的電漿乾蝕刻能精準往下挖出垂直側壁，避免橫向 Undercut 破壞鄰近奈米線距。'
        },
        {
          question: '什麼是「銅大馬士革（Damascene）製程」的核心步驟順序？',
          options: [
            '先鋪滿銅 → 再用乾蝕刻把不要的銅燒掉',
            '先在絕緣介電層刻出溝槽 → 鍍阻障層並填滿銅 → 再用 CMP 把表面多餘的銅磨平',
            '直接用 3D 列印把銅絲黏在晶片表面'
          ],
          correctIndex: 1,
          explanation: '因為銅極難用乾式蝕刻氣化移除，大馬士革製程反過來先在 Low-k 介電層刻溝槽填銅，再用 CMP 磨平表面。'
        },
        {
          question: '在 5nm 以下先進晶片中，為什麼業界急著導入 Low-k 介電質、鈷/釕金屬與晶背供電（BSPDN）？',
          options: [
            '為了克服後段細微導線電阻 R 與線間電容 C 暴增造成的「RC 延遲危機」',
            '為了讓晶片重量變重增加手感',
            '為了取消 MOSFET 閘極氧化層'
          ],
          correctIndex: 0,
          explanation: '導線寬度與間距縮小使導線 RC 延遲超越電晶體本身延遲，Low-k 降低 C、BSPDN 把電源移到晶圓背面騰出繞線空間。'
        }
      ]
    },
    en: {
      title: 'Thin-Film Deposition, Etching & Metal Interconnects',
      eyebrow: 'Learning Path · Stage 03 · Fab Physics 09',
      readTime: '9 min read',
      level: 'Deposition & BEOL',
      summary:
        'Lithography only draws the blueprint. Turning 2D masks into 100-story 3D nano-skyscrapers requires monolayer-precise ALD, vertical plasma RIE etching, Copper Damascene with CMP, and new architectures to defeat BEOL interconnect RC delay.',
      sections: [
        {
          id: '09-deposition',
          heading: '1. Thin-Film Deposition Trio: PVD, CVD & Atomic Layer Deposition (ALD)',
          paragraphs: [
            'Growing insulating, barrier, or conductive films relies on three vapor techniques: **PVD (Physical Vapor Deposition / Sputtering)** blasts target atoms onto the wafer line-of-sight with high purity; **CVD (Chemical Vapor Deposition)** decomposes precursor gases on heated wafers for thicker films and moderate trenches.',
            'Yet inside high-aspect-ratio FinFET fins and GAAFET nanosheets, PVD and CVD pinch off trench openings unevenly. **ALD (Atomic Layer Deposition)** solves this by pulsing two alternating gases in **self-limiting** surface reactions—adding just `~0.1 nm` per cycle with near-**100% conformal step coverage**, essential for HKMG gate oxides and wrap-around nanosheets.'
          ]
        },
        {
          id: '09-rie-etch',
          heading: '2. Plasma Dry Etching (RIE): Carving Vertical Nano-Canyons',
          paragraphs: [
            'Once resist opens windows, **etching** removes exposed film beneath. Traditional **wet chemical etching** is **isotropic**—it dissolves equally sideways and downward, undercutting masks and collapsing nanometer lines.',
            'Advanced fabs rely on **Reactive Ion Etching (RIE)**: RF plasma generates reactive radicals and ions accelerated straight downward onto the wafer. Combining vertical ion bombardment with selective chemical volatilization delivers **anisotropic** vertical walls capable of drilling 3D NAND channel holes hundreds of layers deep.'
          ],
          callout: {
            type: 'deep-dive',
            title: 'Fab Secret: Sidewall Passivation Shields',
            body: 'During high-aspect-ratio etching, plasma chemistry deliberately coats vertical walls with a nanometer polymer shield while vertical ions blast away only the trench floor—keeping walls laser-straight.'
          }
        },
        {
          id: '09-damascene-cmp',
          heading: '3. Copper Damascene & Chemical-Mechanical Planarization (CMP)',
          paragraphs: [
            'Above the transistors (FEOL) sits the **Back-End-of-Line (BEOL)**—10 to 15+ layers of crisscrossing metal lines and vertical vias linking billions of devices. Unlike aluminum, which could be blanket-deposited and etched away, **copper** lacks volatile plasma byproducts and resists dry etching.',
            'Engineers borrowed ancient metal-inlay artistry to create **Copper Damascene**: etch trenches into Low-k dielectric first → deposit a `TaN` diffusion barrier → electroplate copper over the whole wafer → polish off excess copper with **CMP (Chemical-Mechanical Planarization)** until only flush inlaid copper lines remain.'
          ]
        },
        {
          id: '09-rc-delay',
          heading: '4. Skyscraper Gridlock: The BEOL Interconnect RC Delay Crisis',
          paragraphs: [
            'As transistors shrink and switch faster, the wiring overhead becomes the dominant bottleneck! Narrowing copper wires to ~10nm triggers severe electron surface scattering (skyrocketing resistance `R`), while tighter spacing balloons parasitic capacitance `C`. Below 5nm, **wire RC delay exceeds transistor switching delay**.',
            'To break this skyscraper gridlock, fabs deploy porous **Low-k dielectrics** (cutting `C`), replace copper in tightest layers with **Cobalt (Co) or Ruthenium (Ru)**, and introduce **Backside Power Delivery Networks (BSPDN)** at 2nm/A16—routing thick power rails onto the wafer’s underside to unclutter front-side signal highways.'
          ],
          formula: {
            expression: 'τ_wire ∝ R_wire · C_wire ∝ (ρ / (W · H)) · (ε_k / S) · L²',
            note: 'Interconnect delay scales with resistivity ρ, dielectric constant ε_k, and length squared L². Shrinking wire width W and spacing S together makes wiring delay climb sharply even as gates get faster.'
          },
          callout: {
            type: 'engineering',
            title: 'Why Do 3nm Chips Stack 15+ Metal Layers?',
            body: 'Bottom tiers (M0–M2) use ultra-fine pitch to wire neighboring cells, while upper tiers (M10–M15) are hundreds of nanometers thick to carry global clocks and heavy power—just like neighborhood streets feeding multi-lane highways.'
          }
        }
      ],
      comparisonTable: {
        title: 'Deposition & Etching Techniques Comparison',
        headers: ['Process', 'Mechanism', 'Conformality / Directionality', 'Precision & Rate', 'Primary Fab Application'],
        rows: [
          ['PVD (Sputtering)', 'Plasma ion target bombardment', 'Directional; poor deep-trench step coverage', 'Fast (nm/sec)', 'Cu seed layers, TaN barriers, Al pads'],
          ['CVD', 'Thermal gas-phase chemical reaction', 'Moderate conformality', 'Fast; ideal for thick films', 'SiO₂/SiN passivation, W plugs, ILD layers'],
          ['ALD', 'Alternating self-limiting monolayers', '~100% conformal on extreme 3D shapes', 'Slow (~0.1 nm/cycle)', 'HKMG gate oxide, GAA nanosheet wraps, thin barriers'],
          ['Wet Etch', 'Liquid acid/base dissolution', 'Isotropic (causes lateral undercut)', 'Fast, low batch cost', 'Resist strip, blanket sacrificial layer removal'],
          ['RIE Dry Etch', 'Vertical ion blast + radical chemistry', 'Highly anisotropic vertical walls', 'Ultra-precise high aspect', 'FinFET fins, 3D NAND deep holes, Damascene trenches']
        ]
      },
      misconceptions: [
        {
          myth: 'Myth: Shrinking transistor gates automatically doubles overall processor speed.',
          reality: 'Below 5nm, nanoscale copper wire resistance and parasitic capacitance cause interconnect RC delay to overtake gate switching delay as the primary speed bottleneck.'
        },
        {
          myth: 'Myth: Copper wires are made just like aluminum—deposit a sheet and plasma-etch away excess metal.',
          reality: 'Copper cannot be dry-etched cleanly! Copper Damascene flips the order: etch dielectric trenches first, plate copper everywhere, then polish flat with CMP.'
        }
      ],
      keyPoints: [
        'Self-limiting ALD achieves near-100% step coverage across deep 3D FinFET and GAAFET geometries.',
        'Anisotropic RIE plasma etching carves vertical nanometer trenches without the lateral undercut of wet chemical baths.',
        'Copper Damascene + CMP builds 15+ BEOL metal tiers, while Low-k dielectrics, Ru/Co, and Backside Power Delivery fight rising RC delay.'
      ],
      conceptTitle: 'Additive & Subtractive Craftsmanship in 3D Nano-Skyscrapers',
      conceptDesc:
        'Hundreds of deposition, anisotropic etch, and CMP cycles transform flat wafers into multi-tier transistor skyscrapers.',
      relatedLab: {
        path: '/manufacturing',
        badge: 'PROCESS PIPELINE · FAB VISUALIZER',
        title: 'Connect Polishing, Deposition, Etching & Metallization',
        description: 'Explore the Chip Manufacturing visualizer and map these three stages to this lesson:',
        ctaLabel: 'Open Chip Manufacturing',
        tasks: [
          'Inspect Step 02 (Slicing & Polishing) to see how CMP achieves mirror flatness—a step repeated after every Copper Damascene metal tier.',
          'Compare Step 03 (Deposition) and Step 04 (Etching) as alternating additive and subtractive sculpting cycles.',
          'Review Step 05 (Implantation & Metallization) to visualize multi-layer interconnects linking bottom transistors and consider how thinner wires worsen RC delay.'
        ]
      },
      quiz: [
        {
          question: 'Why do advanced GAAFET nanosheets and deep 3D trenches rely heavily on ALD instead of PVD sputtering?',
          options: [
            'ALD uses alternating self-limiting monolayer reactions to achieve near-100% conformal step coverage inside tight 3D cavities',
            'PVD cannot deposit any metal',
            'ALD operates without gases or vacuum'
          ],
          correctIndex: 0,
          explanation: 'Self-limiting surface chemistry ensures uniform atomic-thickness films regardless of trench depth or shadowing.'
        },
        {
          question: 'Why must nanoscale logic trenches use RIE dry plasma etching instead of wet chemical baths?',
          options: [
            'Wet etching is isotropic and undercuts masks sideways, whereas vertical ion bombardment in RIE produces straight anisotropic sidewalls',
            'Wet etching cannot touch silicon dioxide',
            'RIE turns silicon directly into copper'
          ],
          correctIndex: 0,
          explanation: 'Directional ion acceleration prevents lateral undercut and maintains sharp vertical trench profiles.'
        },
        {
          question: 'What is the defining sequence of the Copper Damascene process?',
          options: [
            'Coat blanket copper → dry-etch away unwanted copper',
            'Etch trenches into dielectric → deposit barrier & electroplate copper → polish excess copper flat via CMP',
            '3D-print copper wires onto bare silicon'
          ],
          correctIndex: 1,
          explanation: 'Because copper resists dry plasma etching, Damascene inlays copper into pre-etched trenches and polishes the top flat with CMP.'
        },
        {
          question: 'Why are advanced sub-5nm nodes adopting Low-k dielectrics, Ruthenium/Cobalt, and Backside Power Delivery (BSPDN)?',
          options: [
            'To curb the BEOL interconnect RC delay crisis caused by soaring resistance R and capacitance C in tiny wires',
            'To make chips heavier',
            'To eliminate MOSFET gate oxides'
          ],
          correctIndex: 0,
          explanation: 'Tight wiring raises R and C dramatically; Low-k lowers capacitance while BSPDN moves power lines to the wafer backside to relieve front-side congestion.'
        }
      ]
    }
  },
  {
    id: '10',
    number: '10',
    stageId: 'stage-3',
    relatedGlossaryIds: ['packaging', 'chiplet', 'wafer'],
    zh: {
      title: '良率經濟學、先進封裝與 Chiplet 時代',
      eyebrow: '學習路徑 · 階段 03 · 產業經濟 10',
      readTime: '10 分鐘精讀',
      level: '系統與經濟學',
      summary:
        '一片兩萬美元的 3nm 晶圓能賣出多少好晶片？解析 Poisson 與 Murphy 良率模型如何懲罰大面積晶片、858 mm² 光罩極限如何逼出 2.5D CoWoS 矽中介層與 HBM 堆疊，以及 Chiplet 小晶片如何接棒延續摩爾定律。',
      sections: [
        {
          id: '10-yield-models',
          heading: '1. 良率經濟學：為什麼晶粒面積翻倍，成本卻暴漲四倍？',
          paragraphs: [
            '無塵室再乾淨，每平方公分晶圓表面仍存在隨機微粒或晶格缺陷密度 `D₀`（例如 `0.10 defects/cm²`）。當單顆晶粒面積 `A` 變大時，一顆晶片不僅單片晶圓能切的**總毛晶粒數（DPW）**減少，更致命的是「踩中一顆致命缺陷就整顆報廢」的風險呈指數上升！',
            '最基礎的 **Poisson 良率模型** 假設缺陷完全均勻獨立，給出 `Y = exp(-A · D₀)`。但實際工廠中缺陷常聚集成群（Clustering，例如晶圓邊緣或某個區域偏多），因此業界更常採用 **Murphy 良率模型**——它對面積的懲罰略緩於純 Poisson，精準貼近台積電與各大晶圓廠的真實量產統計曲線。'
          ],
          formula: {
            expression: 'Poisson: Y = exp(-A·D₀)   ｜   Murphy: Y = ((1 - exp(-A·D₀)) / (A·D₀))²',
            note: '其中 A 為單顆晶粒面積（cm²），D₀ 為每平方公分缺陷密度。同樣一片 $18,000 的晶圓，110 mm² 手機 SoC 良率可達 ~88%、切出五百多顆；800 mm² 超級 AI GPU 良率跌破 40%，單顆裸晶成本暴衝十幾倍！'
          }
        },
        {
          id: '10-reticle-limit',
          heading: '2. 858 mm² 光罩極限：單一大晶片的物理天花板',
          paragraphs: [
            '就算科技巨頭願意不計成本打造一顆超級巨無霸單一晶片（Monolithic Die），微影機台本身還有一道硬性天花板——**光罩極限（Reticle Limit）**。標準 EUV 光罩掃描曝光欄位最大僅約 `26 mm × 33 mm`（面積約 **858 mm²**；而在 High-NA EUV 的 4×/8× 非等向光學下，單次曝光欄位甚至縮半為約 429 mm²）。',
            '像 NVIDIA H100（~814 mm²）這類單晶片 AI GPU 幾乎已死死頂住光罩極限邊緣。想在單一封裝內塞進更多電晶體與龐大 HBM 記憶體控制器，業界必須把「在單一矽片上蓋滿所有功能」的舊思維徹底打掉重練。'
          ]
        },
        {
          id: '10-cowos-hbm',
          heading: '3. 2.5D CoWoS 矽中介層與 HBM：把多顆晶片縫合成巨獸',
          paragraphs: [
            '為了解開光罩天花板與記憶體頻寬牆，先進封裝技術從過去只負責保護晶粒、拉出焊線的傳統角色，躍升為延續算力成長的主戰場。其中最耀眼的明星就是台積電 **2.5D CoWoS（Chip-on-Wafer-on-Substrate）**。',
            'CoWoS 的關鍵是在載板與晶片之間，墊入一片用微影製程做出超細銅線的**矽中介層（Silicon Interposer）**——這片矽中介層可以做超過光罩面積兩倍以上，上面同時並排擺放運算 GPU 晶粒與 4 到 8 顆垂直堆疊的 **HBM 高頻寬記憶體**。晶片之間透過矽中介層上的微米級導線直接高速對話，延遲與功耗遠低於走傳統印刷電路板（PCB）！'
          ],
          callout: {
            type: 'deep-dive',
            title: '2.5D 封裝 vs 3D 封裝差在哪？',
            body: '2.5D（如 CoWoS）是把多顆晶粒「水平並排」放在同一片矽中介層上互連；真正的 3D 封裝（如 SoIC / Hybrid Bonding）則是讓邏輯晶片與快取 SRAM 晶粒「垂直面對面銅對銅直接鍵合」，互連密度再飆升百倍！'
          }
        },
        {
          id: '10-chiplet',
          heading: '4. Chiplet（小晶片）時代：異質整合拯救摩爾定律',
          paragraphs: [
            '既然一顆 800 mm² 大晶片良率太慘，為什麼不把它**拆成 4 顆 200 mm² 的小晶片（Chiplet）**？根據 Murphy 良率公式，4 顆小晶片各自都能享有超過 80% 的高良率，就算偶爾壞掉一顆也只需丟棄那 1/4 面積的矽，整體有效成本大幅腰斬，還能跨越 858 mm² 光罩限制（例如把兩顆運算晶粒接成超過 1,600 mm² 的雙晶粒系統級封裝）。',
            '更聰明的是**異質整合（Heterogeneous Integration）**：類比電路、PCIe 與記憶體 I/O 接口在 3nm 製程下幾乎不會縮小，根本沒必要花每片兩萬美元去燒先進製程！工程師可以把「運算核心（Compute Die）」留在最昂貴的 3nm/2nm 節點，而把「I/O Die 與大容量快取」留在成熟便宜的 6nm/12nm 製程，最後透過 UCIe 標準介面與 CoWoS 先進封裝完美組裝——這就是 AMD EPYC、Apple Ultra 與現代 AI 加速卡的共同勝利方程式。'
          ],
          callout: {
            type: 'engineering',
            title: '產業觀察：為什麼系統單晶片（SoC）走向「系統級封裝（SiP）」？',
            body: '當微縮單顆晶圓的邊際效益遞減，把不同世代製程、不同材料（邏輯、HBM 記憶體、甚至矽光子引擎）透過先進封裝集成在同一個封裝體內，已成為後摩爾時代最具性價比的算力擴張引擎。'
          }
        }
      ],
      comparisonTable: {
        title: '單一大晶片（Monolithic）vs Chiplet + 2.5D CoWoS 經濟與架構對比表',
        headers: ['比較項目', '傳統單一大晶片 (Monolithic)', 'Chiplet + 2.5D CoWoS 先進封裝'],
        rows: [
          ['面積上限', '受限於單次曝光光罩極限 (~858 mm²)', '透過矽中介層可拼接超過 2×～3× 光罩面積的算力系統'],
          ['晶圓良率與報廢風險', '一顆微粒毀掉整顆大晶片，良率低（~35–50%）', '各小晶片面積小、良率高（~80–95%），大幅減少晶圓浪費'],
          ['製程節點彈性', '全晶片被迫一起用最貴的先進製程 (如 3nm)', '運算核用 3nm、I/O 與模擬用成熟 6nm/12nm（異質整合）'],
          ['記憶體頻寬整合', '須走長距離 PCB 接 DDR，頻寬受限', '直接在矽中介層緊鄰堆疊 HBM，達成數 TB/s 超高頻寬'],
          ['設計與封裝複雜度', '單顆內部佈線直接連通，封裝成本低', '需克服 Die-to-Die 介面協議 (UCIe)、散熱與先進封裝產能挑戰']
        ]
      },
      misconceptions: [
        {
          myth: '誤解：只要無塵室夠乾淨，做一顆 800 mm² 大晶片和做八顆 100 mm² 小晶片的總成本應該差不多。',
          reality: '除了單顆良率會隨面積指數暴跌之外，方形大晶片在圓形晶圓邊緣也會浪費更多無法裁切的邊角空間（Edge Loss），兩者疊加會讓單顆裸晶成本差距高達十倍以上！'
        },
        {
          myth: '誤解：先進封裝（CoWoS）只是把晶片裝進塑膠外殼保護起來的傳統後段加工。',
          reality: '現代 CoWoS 矽中介層本身就是一片用高階微影製造的精密矽晶片，內含數萬條微米級高速銅線，技術門檻與價值早已與晶圓前段製程深度綁定。'
        }
      ],
      keyPoints: [
        'Murphy 良率模型揭示大面積晶粒良率急劇下降與邊緣損失的雙重懲罰，使超大單一晶片成本極為高昂。',
        '單次曝光面臨 ~858 mm² 光罩極限，促使晶片架構師轉向 2.5D CoWoS 矽中介層與 HBM 垂直堆疊突破面積與頻寬牆。',
        'Chiplet 小晶片透過拆小良率紅利與異質整合（先進運算核 + 成熟 I/O 晶粒），成為延續摩爾定律經濟效益的核心方案。'
      ],
      conceptTitle: '從單顆晶圓良率到先進封裝的系統級算力革命',
      conceptDesc:
        '半導體不再只是把單顆晶片越縮越小，而是結合良率統計、矽中介層與異質 Chiplet，在系統層級持續推升算力密度與經濟效益。',
      relatedLab: {
        path: '/lab/wafer-yield',
        badge: '壓軸實戰 · WAFER YIELD & CHIPLET LAB',
        title: '親手試算：旗艦手機 SoC vs AI GPU vs Chiplet 成本大對決',
        description: '立即進入「晶圓良率與晶粒成本計算機」，完成以下三個經濟學驗證任務：',
        ctaLabel: '進入晶圓良率計算機',
        tasks: [
          '點選範例「頂級旗艦手機 SoC (~110 mm²)」，記錄在 12 吋晶圓下的總毛晶粒數（DPW）、Murphy 預估良率與單顆良品成本。',
          '改點「超級 AI 晶片 / GPU (~800 mm²)」，觀察良率與 DPW 如何雙雙崩跌、讓單顆裸晶成本瞬間飆升到數百美元以上！',
          '手動將寬度與高度調成 14.0 mm × 14.0 mm（約 196 mm²，模擬把 800 mm² 拆成 4 顆 Chiplet），比較 4 顆小晶片的總良品數與等效成本比原本省下多少。'
        ]
      },
      quiz: [
        {
          question: '在晶圓良率計算機使用的 Murphy 模型 Y = ((1 - exp(-A·D₀)) / (A·D₀))² 中，為什麼單顆晶粒面積 A 放大 4 倍時，單顆成本通常會暴漲超過 4 倍？',
          options: [
            '因為面積越大，單片晶圓能切的總顆數（DPW）劇減、邊緣裁切浪費增加，且踩中隨機缺陷導致良率 Y 大幅下滑',
            '因為晶圓廠對大晶片會強制收取十倍電費',
            '因為面積變大後矽晶圓會自動縮小成 6 吋'
          ],
          correctIndex: 0,
          explanation: '大面積同時遭受「總顆數變少（幾何邊緣損失加劇）」與「良率下降（踩中缺陷機率上升）」的雙重打擊。'
        },
        {
          question: '什麼是限制單一大晶片（Monolithic Die）面積無法無止境擴張到 1,500 mm² 的「光罩極限（Reticle Limit）」？',
          options: [
            '微影曝光機單次投影掃描的最大光罩成像面積天花板（標準 DUV/EUV 約 858 mm²）',
            '人類手指拿不動超過 858 mm² 的晶片',
            '電晶體在超過 858 mm² 後會失去導電性'
          ],
          correctIndex: 0,
          explanation: '投影物鏡的成像視野上限約為 26 mm × 33 mm（~858 mm²），超過此尺寸的單一晶片無法一次曝光成形。'
        },
        {
          question: '台積電 2.5D CoWoS 先進封裝與 Chiplet（小晶片）架構能同時解決哪兩大難題？',
          options: [
            '完全取代電源供應器與散熱風扇',
            '突破單顆光罩面積與低良率限制，同時在矽中介層上緊鄰整合 HBM 與不同製程節點的異質小晶片（如 3nm 運算核 + 6nm I/O）',
            '讓晶片完全不需要經過測試即可出貨'
          ],
          correctIndex: 1,
          explanation: '拆分成小晶片能享高良率並混用最適合的製程節點，再藉由 CoWoS 矽中介層高速連結各 Chiplet 與 HBM 記憶體。'
        }
      ]
    },
    en: {
      title: 'Yield Economics, Advanced Packaging & Chiplets',
      eyebrow: 'Learning Path · Stage 03 · Economics & Packaging 10',
      readTime: '10 min read',
      level: 'Systems & Economics',
      summary:
        'How many working chips come off a $20,000 wafer? Unpack Poisson vs. Murphy yield models, the ~858 mm² reticle limit capping monolithic giants, and how 2.5D CoWoS silicon interposers, HBM stacks, and Chiplets keep compute scaling alive.',
      sections: [
        {
          id: '10-yield-models',
          heading: '1. Yield Economics: Why Doubling Die Area Multiplies Cost',
          paragraphs: [
            'Even the cleanest fabs retain random microscopic defect density `D₀` (e.g., `0.10 defects/cm²`). Increasing die area `A` delivers a double penalty: fewer **gross dies per wafer (DPW)** fit geometrically inside a circular wafer, and the odds of catching one fatal defect rise sharply!',
            'The simple **Poisson model** assumes uniform random defects (`Y = exp(-A · D₀)`). Because real wafer defects cluster slightly around regions or edges, industry calculators widely use **Murphy’s Yield Model**, capturing realistic clustering across mature and leading-edge fabs.'
          ],
          formula: {
            expression: 'Poisson: Y = exp(-A·D₀)   |   Murphy: Y = ((1 - exp(-A·D₀)) / (A·D₀))²',
            note: 'Where A is die area in cm² and D₀ is defect density. On the same $18,000 wafer, a 110 mm² mobile SoC yields ~88% (>500 chips), while an 800 mm² AI GPU drops under 40%—multiplying cost per good die by over 10×!'
          }
        },
        {
          id: '10-reticle-limit',
          heading: '2. The ~858 mm² Reticle Limit: Ceiling of Monolithic Scaling',
          paragraphs: [
            'Even if a tech giant accepts terrible yield, lithography scanners impose a hard physical wall: the **Reticle Limit**. A standard scanner exposure field maxes out around `26 mm × 33 mm` (`~858 mm²`), and High-NA EUV’s 4×/8× anamorphic optics halves the single-exposure field to `~429 mm²`.',
            'Giant monolithic GPUs like NVIDIA’s H100 (`~814 mm²`) sit right against that optical ceiling. Cramming even more compute cores and HBM controllers into one package demands breaking free from single-die designs.'
          ]
        },
        {
          id: '10-cowos-hbm',
          heading: '3. 2.5D CoWoS Silicon Interposers & HBM Integration',
          paragraphs: [
            'Advanced packaging has evolved from simple plastic protection into the primary engine of system performance. Foremost among these technologies is TSMC’s **2.5D CoWoS (Chip-on-Wafer-on-Substrate)**.',
            'CoWoS places compute dies side-by-side with 4 to 8 vertically stacked **HBM** cubes atop a lithographically patterned **Silicon Interposer** that spans multiples of the reticle limit. Tens of thousands of micron-scale copper wires inside the interposer connect GPUs and memory with orders-of-magnitude lower energy and higher bandwidth than any PCB.'
          ],
          callout: {
            type: 'deep-dive',
            title: '2.5D vs. True 3D Packaging: What Is the Difference?',
            body: '2.5D (like CoWoS) connects chiplets side-by-side through a shared silicon interposer; true 3D (like SoIC Hybrid Bonding) stacks logic and SRAM dies vertically face-to-face with direct copper-to-copper bonds for 100× denser links.'
          }
        },
        {
          id: '10-chiplet',
          heading: '4. The Chiplet Era: Heterogeneous Integration Saves Moore’s Law',
          paragraphs: [
            'Instead of gambling on one `800 mm²` monolithic die, architects split it into **four `200 mm²` Chiplets**. Under Murphy’s model, each smaller die enjoys 80%+ yield—discarding only 1/4 of a chip when a defect strikes—while allowing stitched multi-reticle packages exceeding `1,600 mm²`.',
            'Better yet, Chiplets unlock **Heterogeneous Integration**: analog PCIe and I/O blocks barely shrink on 3nm silicon, so keeping **Compute Dies** on leading-edge 3nm/2nm while building **I/O and SRAM Dies** on cheaper 6nm/12nm nodes—then uniting them over UCIe and CoWoS—powers AMD EPYC, Apple Ultra, and flagship AI accelerators.'
          ],
          callout: {
            type: 'engineering',
            title: 'Industry Shift: From System-on-Chip (SoC) to System-in-Package (SiP)',
            body: 'When monolithic scaling hits diminishing returns, uniting different process nodes, HBM stacks, and even optical I/O inside one advanced package becomes the highest-ROI path to scale compute.'
          }
        }
      ],
      comparisonTable: {
        title: 'Monolithic Die vs. Chiplet + 2.5D CoWoS Comparison',
        headers: ['Dimension', 'Monolithic Giant Die', 'Chiplet + 2.5D CoWoS Packaging'],
        rows: [
          ['Area Ceiling', 'Capped at ~858 mm² single reticle limit', 'Silicon interposer stitches 2×–3×+ reticle area in one package'],
          ['Wafer Yield & Scrap', '1 fatal defect ruins entire die (~35–50% yield)', 'Small chiplets yield ~80–95%, slashing scrap waste'],
          ['Process Node Flexibility', 'Entire chip forced onto expensive 3nm node', 'Compute on 3nm; I/O & analog on cost-effective 6nm/12nm'],
          ['Memory Bandwidth', 'Routed over long PCB traces to DDR', 'HBM stacks sit millimeters away on interposer for multi-TB/s bandwidth'],
          ['Engineering Trade-Off', 'Simpler packaging, direct on-die wiring', 'Requires UCIe die-to-die links, thermal dissipation & CoWoS capacity']
        ]
      },
      misconceptions: [
        {
          myth: 'Myth: In a clean fab, one 800 mm² chip costs roughly the same per silicon area as eight 100 mm² chips.',
          reality: 'Not even close! Large dies suffer both higher edge-clipping waste around round wafers and plummeting yield under Murphy’s law, pushing cost per good die more than 10× higher.'
        },
        {
          myth: 'Myth: Advanced packaging like CoWoS is just putting a silicon die inside a plastic shell.',
          reality: 'A CoWoS silicon interposer is itself a lithography-fabricated silicon wafer packed with ultra-fine copper routing—bridging front-end precision with system-level integration.'
        }
      ],
      keyPoints: [
        'Murphy’s yield law penalizes large die areas geometrically and statistically, driving up bare-die cost exponentially.',
        'The ~858 mm² reticle limit forced AI hardware toward 2.5D CoWoS silicon interposers and vertically stacked HBM.',
        'Chiplets combine high small-die yields with heterogeneous node mixing (leading-edge compute + mature I/O) to keep compute scaling affordable.'
      ],
      conceptTitle: 'System-Level Scaling Through Yield Math & Advanced Packaging',
      conceptDesc:
        'Modern semiconductor progress blends defect statistics, silicon interposers, and heterogeneous chiplets to sustain exponential compute growth beyond the reticle limit.',
      relatedLab: {
        path: '/lab/wafer-yield',
        badge: 'FINAL CHALLENGE · WAFER YIELD & CHIPLET LAB',
        title: 'Simulate Smartphone SoC vs. AI GPU vs. 4-Chiplet Economics',
        description: 'Open the Wafer Yield & Die Cost Calculator and test these three real-world scenarios:',
        ctaLabel: 'Launch Wafer Yield Calculator',
        tasks: [
          'Load the "Flagship Smartphone SoC (~110mm²)" preset and record its gross DPW, Murphy yield %, and cost per good die on a 300mm wafer.',
          'Switch to the "Super AI GPU (~800mm²)" preset and watch both DPW and yield plunge—sending cost per bare die soaring.',
          'Set Width and Height to 14.0 mm × 14.0 mm (~196 mm²) to mimic splitting the GPU into 4 Chiplets, and compare the huge jump in yield and drop in equivalent cost.'
        ]
      },
      quiz: [
        {
          question: 'Under Murphy’s yield model Y = ((1 - exp(-A·D₀)) / (A·D₀))², why does quadrupling die area A increase cost per good die by much more than 4×?',
          options: [
            'Larger dies fit far fewer gross DPW on a round wafer (more edge waste) AND suffer sharply lower yield Y due to higher defect odds',
            'Fabs charge 10× higher electricity rates for large dies',
            'Larger dies shrink 300mm wafers down to 150mm'
          ],
          correctIndex: 0,
          explanation: 'Geometric edge loss reduces DPW while larger area raises defect hit probability, compounding bare-die cost.'
        },
        {
          question: 'What is the "Reticle Limit" (~858 mm²) that caps single monolithic chip sizes?',
          options: [
            'The maximum single-exposure projection field size of lithography scanners',
            'The weight limit a robotic arm can lift',
            'The size where silicon stops conducting electricity'
          ],
          correctIndex: 0,
          explanation: 'Scanner optics project a max ~26 mm × 33 mm (~858 mm²) field per exposure, bounding monolithic die area.'
        },
        {
          question: 'Which two bottlenecks do 2.5D CoWoS packaging and Chiplets solve together?',
          options: [
            'Replacing power supplies and cooling fans completely',
            'Breaking past the reticle/yield ceiling while integrating heterogeneous nodes (e.g., 3nm compute + 6nm I/O) and high-bandwidth HBM on a silicon interposer',
            'Skipping wafer testing altogether'
          ],
          correctIndex: 1,
          explanation: 'Chiplets raise yield and optimize node selection, while CoWoS interposers link multiple chiplets and HBM at multi-TB/s bandwidth.'
        }
      ]
    }
  }
];

export function getArticleById(id: string): LessonArticle | undefined {
  return learnArticles.find(article => article.id === id);
}
