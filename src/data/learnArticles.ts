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
}

export interface ArticleContent {
  title: string;
  eyebrow: string;
  readTime: string;
  level: string;
  summary: string;
  paragraphs: string[];
  keyPoints: string[];
  conceptTitle: string;
  conceptDesc: string;
  relatedLab: RelatedLabInfo;
  quiz: QuizQuestion[];
}

export interface LessonArticle {
  id: string;
  number: string;
  stageId: 'stage-1' | 'stage-2';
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
      readTime: '4 分鐘閱讀',
      level: '入門物理',
      summary: '導體容易讓電子通過，絕緣體則阻擋電子；半導體的導電能力介於兩者之間，還能透過溫度、光照與摻雜精準控制，是現代微電子學的基石。',
      paragraphs: [
        '在大自然中，所有材料依據其對電流的傳導能力，主要可被劃分為三大類：導體（Conductors）、絕緣體（Insulators）以及半導體（Semiconductors）。這種分類的核心物理基礎，源於量子力學中的「能帶理論」（Energy Band Theory）。',
        '導體（如金屬銅、鋁、金）具有極豐富的自由電子，其價帶與導帶之間幾乎沒有能隙（Energy Gap），電子只需獲得微小的電壓或熱能即可自由移動，形成強大的電流。相反地，絕緣體（如橡膠、玻璃、石英）的能隙極寬，電子被牢牢束縛在原子核周圍，幾乎無法傳導電流。',
        '半導體（如矽 Silicon、鍺 Germanium）的特性則非常獨特。在絕對零度（0K）時，半導體表現得像絕緣體；但在常溫下，部分價電子能夠獲得足夠的熱能，躍遷跨越適中的能隙進入導帶，成為自由電子，並在原處留下「電洞」。這種介於導通與阻斷之間的特性，賦予了半導體極高的控制潛力。',
        '除了溫度之外，科學家還發現透過「光照」（如太陽能電池與光敏元件）以及最重要的「摻雜技術」（Doping），可以隨心所欲地改變半導體的導電行為。這種可被精準操縱的特性，正是人類能夠建造出億萬電晶體微處理器的根本原因。'
      ],
      keyPoints: [
        '導體能隙約為 0 eV，電子可自由移動；絕緣體能隙過寬（如 SiO₂ 約 9.0 eV），電子難以跨越。',
        '矽（Si）在室溫下的能隙約為 1.12 eV，導電率可隨溫度、光照與雜質濃度大幅調整。',
        '晶片之所以不用純金屬製造，是因為金屬只能永遠導通，無法像半導體一樣做出「受控開關」。'
      ],
      conceptTitle: '能量能隙與導電控制',
      conceptDesc: '半導體的能隙（Band Gap）大小適中，讓電子在獲得適當能量後就能躍遷至導帶，形成可控的電流。',
      relatedLab: {
        path: '/lab/band-gap',
        badge: '對應實驗室 · BAND GAP',
        title: '動手驗證：能帶結構模擬器',
        description: '試著在模擬器中切換銅、矽（Si）與金剛石，並將溫度拉高至 500K 或開啟光照，親自觀察有多少電子能成功躍遷至導帶。',
        ctaLabel: '前往能帶結構模擬器'
      },
      quiz: [
        {
          question: '為什麼晶片的核心邏輯開關必須使用「半導體」，而不是導電性更好的銅（導體）？',
          options: [
            '因為銅在室溫下完全不能導電',
            '因為半導體能透過外部條件精準切換「導通」與「阻斷」狀態',
            '因為半導體的價格永遠比所有金屬都便宜'
          ],
          correctIndex: 1,
          explanation: '導體幾乎沒有能隙，會一直處於導通狀態；只有具備適中能隙的半導體，才能用電場或摻雜精準控制電流開關。'
        },
        {
          question: '當純矽半導體受到加熱或適當光照時，導電性通常會如何變化？',
          options: [
            '更多價電子獲得能量躍遷至導帶，導電性上升',
            '能隙會瞬間變成跟橡膠一樣寬，完全不導電',
            '所有自由電子都會消失，電流歸零'
          ],
          correctIndex: 0,
          explanation: '熱能與光子能提供額外能量，幫助價帶電子跨越 1.12 eV 的能隙進入導帶，產生更多自由電子與電洞。'
        }
      ]
    },
    en: {
      title: 'Conductors, Insulators, and Semiconductors',
      eyebrow: 'Learning Path · Stage 01 · Core Basics 01',
      readTime: '4 min read',
      level: 'Starter Physics',
      summary: 'Conductors easily let electrons pass, while insulators block them; semiconductor conductivity is between both and can be precisely controlled via temperature, light, and doping.',
      paragraphs: [
        'In nature, materials are classified into conductors, insulators, and semiconductors based on their electrical conductivity. This physical classification originates from the Energy Band Theory in quantum mechanics.',
        'Conductors (such as copper, aluminum, gold) have abundant free electrons with virtually no energy gap between the valence band and conduction band, allowing electrons to move freely with tiny voltages. Conversely, insulators (such as rubber, glass, quartz) have a very wide band gap, binding electrons tightly.',
        'Semiconductors (such as silicon and germanium) exhibit unique behavior. At absolute zero (0K), they act as insulators; at room temperature, thermal energy allows some valence electrons to cross the moderate band gap into the conduction band, leaving behind electron holes.',
        'Besides temperature, scientists discovered that external stimuli like light (solar cells) and most importantly doping can precisely manipulate semiconductor behavior. This controllable conductivity enables billion-transistor microprocessors.'
      ],
      keyPoints: [
        'Conductors have ~0 eV band gap; insulators like SiO₂ have a wide ~9.0 eV gap that blocks carriers.',
        'Silicon has a moderate ~1.12 eV band gap at room temperature, making its conductivity tunable.',
        'Computers need controllable switches, not always-on wires—this is why semiconductors outperform pure metals for logic.'
      ],
      conceptTitle: 'Energy Bands and Band Gap',
      conceptDesc: 'The fundamental difference lies in the band gap width. Semiconductors have a moderate gap, enabling external energy to excite electrons and achieve switching and amplification.',
      relatedLab: {
        path: '/lab/band-gap',
        badge: 'RELATED LAB · BAND GAP',
        title: 'Hands-on Experiment: Band Gap Simulator',
        description: 'Switch between Copper, Silicon, and Diamond, raise the temperature to 500K, or toggle light excitation to see carrier jumps live.',
        ctaLabel: 'Open Band Gap Simulator'
      },
      quiz: [
        {
          question: 'Why are logic switches built from semiconductors instead of better-conducting metals like copper?',
          options: [
            'Copper cannot conduct electricity at room temperature',
            'Semiconductors can be precisely switched between conducting and blocking states',
            'Semiconductors are always cheaper than every metal'
          ],
          correctIndex: 1,
          explanation: 'Metals lack a band gap and remain always on. A moderate band gap allows external stimuli and electric fields to switch current on and off.'
        },
        {
          question: 'What happens to intrinsic silicon conductivity when temperature rises or light shines on it?',
          options: [
            'More valence electrons jump to the conduction band, increasing conductivity',
            'Its band gap widens to behave like rubber',
            'All free carriers vanish immediately'
          ],
          correctIndex: 0,
          explanation: 'Thermal energy and photons excite electrons across the ~1.12 eV gap, creating more free electrons and holes.'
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
      readTime: '4 分鐘閱讀',
      level: '材料結構',
      summary: '矽原子擁有四個價電子，會與鄰近原子形成完美的正四面體共價鍵結。這種晶體結構提供了極佳的化學穩定性與物理支撐，是半導體工業無可取代的核心材料。',
      paragraphs: [
        '在元素週期表中，矽（Silicon，原子序 14）屬於第四族元素。它是地殼中含量僅次於氧的豐富元素，主要存在於石英砂（二氧化矽）之中。然而，要將石英砂提煉成適合半導體製造的高純度電子級單晶矽（Purity > 99.9999999%），需要經過極其繁複的還原與柴氏拉晶法（Czochralski process）。',
        '為什麼整個半導體產業如此依賴矽？關鍵在於矽原子的外層擁有四個「價電子」（Valence Electrons）。為了追求化學穩定性，每個矽原子會與周圍四個相鄰的矽原子各分享一個電子，形成強固的「共價鍵」（Covalent Bond）。',
        '這種共價鍵排列呈現出完美的三維正四面體晶格結構（金剛石立方晶系）。在常溫下，這些共價鍵將電子緊緊鎖在晶格之中，因此高純度的本質矽（Intrinsic Silicon）導電率其實相當低，更像是一種絕緣體。',
        '然而，正是這種完美且安定的晶體結構，提供了無與倫比的機械強度與絕緣基底。在後續製程中，工程師可以在這個完美的基底上進行微影與摻雜，精準雕刻出無數奈米級的電子迴路。'
      ],
      keyPoints: [
        '矽原子最外層有 4 個價電子，透過與周圍 4 個鄰居共用電子達成穩定的「八隅體」結構。',
        '電子級單晶矽純度需達 9N 以上（99.9999999%），減少晶格缺陷對電子移動的干擾。',
        '矽表面容易生長出高品質的二氧化矽（SiO₂）絕緣層，成為 MOSFET 閘極氧化層的天選材料。'
      ],
      conceptTitle: '晶格結構與化學安定性',
      conceptDesc: '完美的金剛石晶格確保了電子傳輸時受到的晶格散射極少；同時，矽表面自然生成的二氧化矽（SiO₂）薄膜是極佳的絕緣層，成就了平面製程技術。',
      relatedLab: {
        path: '/manufacturing',
        badge: '製程連結 · WAFER FAB',
        title: '看看石英砂如何拉成單晶矽晶圓',
        description: '前往「晶片製造工藝」，互動切換「01 純化與長晶」與「02 切片與拋光」，觀察柴氏拉晶法如何打造無缺陷晶圓基底。',
        ctaLabel: '前往晶片製造工藝'
      },
      quiz: [
        {
          question: '每個矽原子最外層有幾個價電子，會與相鄰幾個矽原子形成共價鍵？',
          options: [
            '2 個價電子，與 2 個原子鍵結',
            '4 個價電子，與 4 個原子形成正四面體共價鍵',
            '8 個價電子，不與其他原子共用電子'
          ],
          correctIndex: 1,
          explanation: '矽屬於第四族元素，擁有 4 個價電子，因此會與周圍 4 個矽原子各共用 1 對電子，構成穩固的三維晶格。'
        },
        {
          question: '除了原料豐富與晶格穩定，矽之所以在半導體製程大勝鍺（Ge）的關鍵材料優勢是？',
          options: [
            '矽的表面可以自然長出品質極佳的 SiO₂ 絕緣薄膜',
            '矽在常溫下是液態，比較容易塑形',
            '矽不需要純化就能直接做成處理器'
          ],
          correctIndex: 0,
          explanation: '高品質的二氧化矽（SiO₂）絕緣層讓平面製程與 MOSFET 閘極絕緣變得可靠且容易量產。'
        }
      ]
    },
    en: {
      title: 'Silicon Crystals and Covalent Bonds',
      eyebrow: 'Learning Path · Stage 01 · Core Basics 02',
      readTime: '4 min read',
      level: 'Material Structure',
      summary: 'Silicon atoms have four valence electrons, forming tetrahedral covalent bonds. This crystal structure provides exceptional stability and serves as the core material of the semiconductor industry.',
      paragraphs: [
        'In the periodic table, silicon (atomic number 14) is a Group IV element. It is the second most abundant element in the Earth\'s crust, found primarily in quartz sand. However, refining quartz into electronic-grade single-crystal silicon (Purity > 99.9999999%) requires complex reduction and the Czochralski process.',
        'Why does the semiconductor industry rely so heavily on silicon? The key lies in its four valence electrons. To achieve stability, each silicon atom shares electrons with four neighboring atoms, forming strong covalent bonds.',
        'This arrangement forms a 3D tetrahedral crystal lattice (diamond cubic structure). At room temperature, these bonds lock electrons tightly, meaning pure intrinsic silicon has low conductivity, acting almost as an insulator.',
        'Nevertheless, this stable crystal structure provides unmatched mechanical strength and a pristine substrate. Engineers can subsequently perform photolithography and doping to sculpt billions of nanoscale circuits.'
      ],
      keyPoints: [
        'Each silicon atom has 4 valence electrons and shares pairs with 4 neighbors to form a stable octet.',
        'Electronic-grade silicon requires >99.9999999% (9N+) purity to avoid crystal defects scattering electrons.',
        'Silicon readily forms a high-quality native oxide (SiO₂), providing an ideal insulator for planar MOSFET fabrication.'
      ],
      conceptTitle: 'Lattice Structure and Material Advantages',
      conceptDesc: 'The perfect diamond lattice minimizes electron scattering during transit. Additionally, the native silicon dioxide (SiO₂) layer on silicon provides an exceptional insulating dielectric for planar processing.',
      relatedLab: {
        path: '/manufacturing',
        badge: 'PROCESS LINK · WAFER FAB',
        title: 'See How Quartz Sand Becomes a Silicon Wafer',
        description: 'Explore "01 Purification & Crystal Growth" and "02 Slicing & Polishing" in the interactive Chip Manufacturing visualizer.',
        ctaLabel: 'Explore Chip Manufacturing'
      },
      quiz: [
        {
          question: 'How many valence electrons does a silicon atom have, and how many neighbors does it bond with?',
          options: [
            '2 valence electrons, bonding with 2 neighbors',
            '4 valence electrons, forming tetrahedral covalent bonds with 4 neighbors',
            '8 valence electrons, forming no bonds'
          ],
          correctIndex: 1,
          explanation: 'As a Group IV element, silicon has 4 valence electrons and shares one electron with each of four neighboring silicon atoms.'
        },
        {
          question: 'What key fabrication advantage helped silicon surpass germanium (Ge) in planar ICs?',
          options: [
            'Silicon easily grows a high-quality SiO₂ insulating dielectric layer',
            'Silicon is liquid at room temperature',
            'Silicon requires zero purification'
          ],
          correctIndex: 0,
          explanation: 'Thermal silicon dioxide (SiO₂) forms an exceptionally clean and stable insulating barrier for MOSFET gates.'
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
      readTime: '4 分鐘閱讀',
      level: '載子調控',
      summary: '透過向純矽中摻入微量特定雜質元素，工程師能夠創造出帶負電的 N 型半導體與帶正電的 P 型半導體，為控制電流奠定基礎。',
      paragraphs: [
        '純矽晶體的導電能力雖然穩定但過於微弱，無法直接應用於邏輯運算或訊號放大。為了突破這個限制，半導體製程中引入了關鍵的「摻雜」（Doping）技術——在極高純度的矽晶圓中，以精密控制的劑量植入特定元素原子。',
        '當我們向矽晶體中摻入含有五個價電子的元素（例如磷 Phosphorus、砷 Arsenic，屬於周期表第五族），這些雜質原子會取代原本矽原子的位置。由於五個電子中只有四個參與共價鍵結，多出來的那第五個電子便成為了可以自由移動的「自由電子」。這種富含自由電子的半導體被稱為 **N 型半導體（Negative-type Semiconductor）**。',
        '相對地，如果我們向矽晶體中摻入含有三個價電子的元素（例如硼 Boron、鎵 Gallium，屬於周期表第三族），由於少了一個電子來填滿共價鍵，會在晶格中留下一個帶正電特性、渴望抓取電子的空位，稱為 **「電洞」（Hole）**。這種富含電洞的半導體被稱為 **P 型半導體（Positive-type Semiconductor）**。',
        'N 型半導體中的自由電子與 P 型半導體中的電洞，在半導體物理中被統稱為 **「載子」（Carriers）**。透過精準控制摻雜濃度與分佈，工程師可以隨心所欲地調節材料的電阻率與導電特性。'
      ],
      keyPoints: [
        'N 型半導體：摻入 5 價元素（磷 P、砷 As），多出 1 顆自由電子（Negative），電子為多數載子。',
        'P 型半導體：摻入 3 價元素（硼 B、鎵 Ga），缺少 1 顆電子而產生電洞（Positive），電洞為多數載子。',
        '雖然叫 N 型（負）與 P 型（正），但整塊半導體材料本身仍維持「電中性」，改變的是可移動載子的種類。'
      ],
      conceptTitle: '雜質能階與載子調控',
      conceptDesc: 'N 型半導體提供豐富的自由電子（多數載子），P 型半導體提供豐富的電洞（多數載子）。兩者的組合是建構二極體、電晶體與所有複雜積體電路的根本材料單元。',
      relatedLab: {
        path: '/lab/transistor',
        badge: '延伸預習 · MOSFET',
        title: '看看 N 型與 P 型區如何組成電晶體',
        description: '現代 MOSFET 正是在 P 型基底上摻雜出兩塊 N+ 區（NMOS），或相反構成 PMOS。前往電晶體模擬器切換 NMOS 與 PMOS 觀察差異！',
        ctaLabel: '前往電晶體與 CMOS 模擬器'
      },
      quiz: [
        {
          question: '若想把純矽（4 價）改造成富含自由電子的「N 型半導體」，應該摻入哪一類元素？',
          options: [
            '含 3 個價電子的第三族元素（如硼 Boron）',
            '含 5 個價電子的第五族元素（如磷 Phosphorus、砷 Arsenic）',
            '含 4 個價電子的碳原子'
          ],
          correctIndex: 1,
          explanation: '五價元素取代矽原子後，4 個電子形成共價鍵，多出的第 5 個電子就能輕鬆成為自由移動的導電電子。'
        },
        {
          question: '關於「電洞（Hole）」與 P 型半導體的敘述，下列何者正確？',
          options: [
            '電洞是因為共價鍵缺少電子而形成的空位，可視為帶正電的載子',
            'P 型半導體整塊晶體帶有強烈的淨正電荷，會電人',
            '電洞是由摻入磷原子所產生的'
          ],
          correctIndex: 0,
          explanation: '摻入三價硼原子會產生缺少電子的空位（電洞），鄰近電子填補空位就等效於電洞在移動；材料整體質子與電子總數相等，仍呈電中性。'
        }
      ]
    },
    en: {
      title: 'P-type and N-type Semiconductors',
      eyebrow: 'Learning Path · Stage 01 · Core Basics 03',
      readTime: '4 min read',
      level: 'Carrier Control',
      summary: 'By doping pure silicon with trace specific impurities, engineers create negative N-type and positive P-type semiconductors, establishing the foundation for current control.',
      paragraphs: [
        'Pure silicon crystals have stable yet insufficient conductivity for logic computation or amplification. To overcome this, the semiconductor industry employs "doping"—introducing precisely controlled doses of impurity atoms into ultrapure silicon wafers.',
        'When group V elements with five valence electrons (like phosphorus or arsenic) are doped into silicon, they replace silicon atoms. Four electrons form covalent bonds, leaving the fifth electron free to move. This electron-rich material is called **N-type semiconductor**.',
        'Conversely, doping group III elements with three valence electrons (like boron or gallium) leaves a vacancy in the covalent bond seeking an electron, termed an **electron hole**. This hole-rich material is called **P-type semiconductor**.',
        'Free electrons in N-type and holes in P-type are collectively called **carriers**. By precisely controlling doping concentration and profiles, engineers can tailor material resistivity and electrical behavior at will.'
      ],
      keyPoints: [
        'N-type silicon is doped with Group V atoms (P, As), adding extra mobile electrons as majority carriers.',
        'P-type silicon is doped with Group III atoms (B, Ga), creating mobile electron holes as majority carriers.',
        'Both N-type and P-type blocks remain electrically neutral overall—doping changes mobile carrier polarity, not net charge.'
      ],
      conceptTitle: 'Impurity Energy Levels and Carrier Control',
      conceptDesc: 'N-type provides abundant free electrons (majority carriers) and P-type provides abundant holes. Their combination is the fundamental building block for diodes, transistors, and integrated circuits.',
      relatedLab: {
        path: '/lab/transistor',
        badge: 'NEXT PREVIEW · MOSFET',
        title: 'See How N-type & P-type Regions Build a Transistor',
        description: 'An NMOS places N+ regions inside a P-type body, while PMOS reverses them. Compare both live in the Transistor & CMOS Lab!',
        ctaLabel: 'Open Transistor & CMOS Lab'
      },
      quiz: [
        {
          question: 'Which impurity turns pure silicon (4 valence electrons) into an electron-rich N-type semiconductor?',
          options: [
            'Group III elements with 3 valence electrons (e.g., Boron)',
            'Group V elements with 5 valence electrons (e.g., Phosphorus or Arsenic)',
            'Group IV carbon atoms'
          ],
          correctIndex: 1,
          explanation: 'Group V atoms use 4 electrons for covalent bonding and donate the 5th electron as a mobile charge carrier.'
        },
        {
          question: 'Which statement about electron holes in P-type silicon is accurate?',
          options: [
            'A hole is a covalent bond vacancy that behaves like a positively charged carrier',
            'A P-type crystal carries a strong net positive charge',
            'Holes are created by doping phosphorus'
          ],
          correctIndex: 0,
          explanation: 'Group III boron creates an electron vacancy (hole). Neighboring electrons hop into it, making the hole move as a positive carrier while the crystal stays neutral.'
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
      readTime: '5 分鐘閱讀',
      level: '元件物理',
      summary: '當 P 型與 N 型半導體緊密接合時，交界處會形成耗盡區與內建電場，造就了神奇的單向導電特性，成就了現代二極體與整流電路。',
      paragraphs: [
        '將 P 型半導體（富含電洞）與 N 型半導體（富含自由電子）透過先進半導體製程融合成單一晶片時，兩者交界處會發生劇烈的物理現象，稱為 **PN 接面（PN Junction）**。',
        '在交界處，N 型區的自由電子會受到濃度差驅動向 P 型區擴散，而 P 型區的電洞也會向 N 型區擴散。當電子與電洞在接面處相遇並結合（Recombination）後，會在介面兩側留下無法自由移動的正離子與負離子，形成一個不含自由載子的「耗盡區」（Depletion Region），並在內部建立一個阻止載子繼續擴散的「內建電場」。',
        '此時如果我們外加電壓：當正極接 P 型、負極接 N 型（稱為 **順向偏壓 Forward Bias**），外加電場會抵銷內建電場，使耗盡區縮小，電流得以順暢通過；反之，若正極接 N 型、負極接 P 型（稱為 **逆向偏壓 Reverse Bias**），外加電場會使耗盡區擴大，幾乎沒有電流能通過。',
        '這種 **「單向導電性」（Unidirectional Conductivity）** 讓 PN 接面成為 **二極體（Diode）** 的核心運作原理。二極體廣泛應用於電源整流（將交流電轉為直流電）、邏輯閘保護、LED 發光與太陽能光電轉換中。'
      ],
      keyPoints: [
        '耗盡區（Depletion Region）是載子複合後留下的「無載子隔離帶」，內建電場會阻擋進一步擴散。',
        '順向偏壓（P 接正、N 接負）：耗盡區變窄，跨越門檻電壓（矽約 0.7V）後大量導通。',
        '逆向偏壓（P 接負、N 接正）：耗盡區變寬，形同高電阻開路，實現「電子單向止逆閥」。'
      ],
      conceptTitle: '單向導電閥門與耗盡區',
      conceptDesc: 'PN 接面就像電子世界的單向止逆閥。順向時暢行無阻，逆向時封鎖電流，這種非線性開關特性是數位邏輯與電源轉換不可或缺的基石。',
      relatedLab: {
        path: '/lab/transistor',
        badge: '進階實作 · 元件導通',
        title: '從雙端點二極體邁向三端點電晶體',
        description: '二極體靠順逆偏壓單向開關；MOSFET 則多了一顆「閘極」獨立控制通道。前往電晶體模擬器親自調整電壓看通道變化！',
        ctaLabel: '前往電晶體與 CMOS 模擬器'
      },
      quiz: [
        {
          question: '將電源正極接在 P 型半導體、負極接在 N 型半導體時，PN 接面處會發生什麼事？',
          options: [
            '順向偏壓：耗盡區變窄，電流順暢通過',
            '逆向偏壓：耗盡區變寬，電流被阻斷',
            '載子完全停止任何運動，永遠不導電'
          ],
          correctIndex: 0,
          explanation: '外加順向電壓會抵銷 PN 接面的內建電場，縮窄耗盡區，讓多數載子順利通過接面形成電流。'
        },
        {
          question: 'PN 接面中央的「耗盡區（Depletion Region）」有什麼特徵？',
          options: [
            '充滿高濃度的金屬銅原子',
            '自由電子與電洞在此復合消失，幾乎沒有可移動的自由載子',
            '它的寬度在順向與逆向偏壓下永遠固定不變'
          ],
          correctIndex: 1,
          explanation: '耗盡區因為電子與電洞復合，只留下固定在晶格上的正負離子，成為阻擋電流的絕緣區。'
        }
      ]
    },
    en: {
      title: 'PN Junction and Diode',
      eyebrow: 'Learning Path · Stage 02 · Core Device 04',
      readTime: '5 min read',
      level: 'Device Physics',
      summary: 'When P-type and N-type semiconductors are joined, a depletion region and built-in electric field form at the interface, creating unidirectional conductivity for diodes and rectification.',
      paragraphs: [
        'When P-type and N-type semiconductors are fabricated into a single crystal, a profound physical phenomenon occurs at their boundary: the **PN Junction**.',
        'At the interface, free electrons from the N-side diffuse toward the P-side, and holes from the P-side diffuse toward the N-side. When electrons and holes recombine at the junction, they leave behind fixed positive and negative ions, creating a carrier-free **Depletion Region** with an internal built-in electric field.',
        'Applying external voltage: Forward bias (positive to P, negative to N) overcomes the built-in field, shrinking the depletion region and allowing heavy current flow. Reverse bias (positive to N, negative to P) widens the depletion region, blocking current almost entirely.',
        'This **unidirectional conductivity** forms the core principle of **diodes**. Diodes are essential for AC-to-DC rectification, circuit protection, LED lighting, and solar power conversion.'
      ],
      keyPoints: [
        'The depletion region is a carrier-free zone with a built-in electric field formed by diffused and recombined carriers.',
        'Forward bias (+ to P, - to N) narrows the depletion region, conducting strongly past ~0.7V for silicon.',
        'Reverse bias (+ to N, - to P) widens the depletion region, blocking current like a one-way check valve.'
      ],
      conceptTitle: 'Unidirectional Valve and Depletion Region',
      conceptDesc: 'The PN junction acts as a one-way valve for electricity. Passing current forward while blocking it in reverse, this non-linear switching property is fundamental to digital logic and power conversion.',
      relatedLab: {
        path: '/lab/transistor',
        badge: 'NEXT STEP · SWITCHING',
        title: 'Step Up from 2-Terminal Diodes to MOSFETs',
        description: 'Diodes switch by forward/reverse voltage across two terminals. MOSFETs add an isolated Gate to control current with zero static gate flow.',
        ctaLabel: 'Open Transistor & CMOS Lab'
      },
      quiz: [
        {
          question: 'What happens when positive voltage is applied to the P-side and negative to the N-side?',
          options: [
            'Forward bias: the depletion region shrinks and current flows easily',
            'Reverse bias: the depletion region widens and blocks current',
            'All charge carriers freeze permanently'
          ],
          correctIndex: 0,
          explanation: 'Forward bias opposes the built-in electric field, narrowing the depletion barrier so majority carriers can cross.'
        },
        {
          question: 'What characterizes the Depletion Region at a PN junction?',
          options: [
            'It is filled with mobile copper atoms',
            'Electrons and holes recombine there, leaving almost no free carriers',
            'Its width never changes under external voltage'
          ],
          correctIndex: 1,
          explanation: 'Recombination depletes mobile electrons and holes, leaving fixed ions that create the built-in barrier.'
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
      readTime: '5 分鐘閱讀',
      level: '核心開關',
      summary: '金屬氧化物半導體場效電晶體（MOSFET）是現代微電子學最偉大的發明。它利用電場效應控制通道開關，數十億顆 MOSFET 支撐了整個電腦、手機與 AI 時代。',
      paragraphs: [
        '在前幾章中我們了解了半導體、摻雜與 PN 接面，而所有這些基礎最終都是為了實現一項最關鍵的功能：**用微小的訊號來控制巨大的電流，也就是「開關與放大」**。達成這個目標最成功的元件，就是 **MOSFET（Metal-Oxide-Semiconductor Field-Effect Transistor，金屬氧化物半導體場效電晶體）**。',
        'MOSFET 的結構主要由四個端點組成：**源極（Source）**、**汲極（Drain）**、**閘極（Gate）** 以及 **基底（Body/Substrate）**。在源極與汲極之間隔著半導體基底，而閘極則透過一層極薄的絕緣氧化層（SiO₂）與半導體隔開，因此閘極基本上沒有直流電流流入，是一個純粹靠「電場」控制的元件。',
        '其運作原理如同水龍頭的閥門：當我們在閘極（Gate）施加足夠的電壓時，會在閘極下方吸引並感應出自由電子，在源極與汲極之間臨時建立起一座導電的「通道」（Channel）。此時源極與汲極之間便能順暢導通電流（代表開關開啟，輸出 1）。當撤除閘極電壓時，通道消失，電流被切斷（代表開關關閉，輸出 0）。',
        '現代先進製程（如 3nm、2nm 鰭式場效電晶體 FinFET 與環繞閘極 GAAFET）將 MOSFET 縮小到奈米尺度。在一顆指甲大小的晶片上，可以集結高達數百億甚至上千億顆這樣的微型開關，以每秒數十億次的頻率進行切換，這就是現代 CPU、GPU 以及人工智慧運算的底層物理奧秘。'
      ],
      keyPoints: [
        '閘極（Gate）被氧化絕緣層（SiO₂ / High-k）隔開，靠「電場」感應出反轉通道，幾乎不耗費靜態閘極電流。',
        '只有當閘極電壓超過臨界電壓（Vth），源極（Source）與汲極（Drain）之間才會形成導通通道。',
        '將 NMOS 與 PMOS 配對即組成 CMOS 反相器與各種邏輯閘（NAND、NOR、XOR），實現極低功耗運算。'
      ],
      conceptTitle: '電場效應與奈米級開關',
      conceptDesc: 'MOSFET 利用閘極電壓產生的電場來控制通道的開閉，實現無功耗（或極低功耗）的靜態開關控制，是推動莫爾定律（Moore\'s Law）持續前進的核心引擎。',
      relatedLab: {
        path: '/lab/transistor',
        badge: '必做實驗 · MOSFET & CMOS',
        title: '立即實作：MOSFET 與 CMOS 動態模擬器',
        description: '拖動閘極電壓 Vgs 滑桿跨過臨界電壓 0.6V，親眼看見 N 型反轉通道形成；再切換到「CMOS 反相器」分頁，看看兩顆電晶體如何做出 NOT 邏輯閘！',
        ctaLabel: '進入 MOSFET 與 CMOS 模擬器'
      },
      quiz: [
        {
          question: 'MOSFET 中，負責透過「電場」決定源極與汲極之間是否形成導電通道的端點是？',
          options: [
            '源極（Source）',
            '閘極（Gate）',
            '封裝外殼'
          ],
          correctIndex: 1,
          explanation: '閘極位於極薄的絕緣氧化層上方，施加足夠的閘極電壓（超過 Vth）就能產生電場感應出導電通道。'
        },
        {
          question: '為什麼現代處理器大多採用 CMOS（互補式 NMOS + PMOS）架構？',
          options: [
            '因為待機時總有一側電晶體完全關閉，大幅降低靜態功耗與發熱',
            '因為 CMOS 不需要使用任何半導體材料',
            '因為 CMOS 只能處理類比音訊，不能算 0 與 1'
          ],
          correctIndex: 0,
          explanation: 'CMOS 反相器在輸出穩定為 0 或 1 時，PMOS 與 NMOS 不會同時導通，因此靜態電流趨近於零，讓數百億顆電晶體能塞進單顆晶片而不燒毀。'
        }
      ]
    },
    en: {
      title: 'MOSFET: The Microscopic Switch of the Digital World',
      eyebrow: 'Learning Path · Stage 02 · Core Device 05',
      readTime: '5 min read',
      level: 'Core Switch',
      summary: 'The Metal-Oxide-Semiconductor Field-Effect Transistor (MOSFET) is microelectronics\' greatest invention, using electric fields to control channel switching for computers, phones, and AI.',
      paragraphs: [
        'In previous chapters we explored semiconductors, doping, and PN junctions. All these foundations culminate in a vital function: **using small signals to control large currents—switching and amplification**. The most successful device achieving this is the **MOSFET**.',
        'A MOSFET consists of four terminals: **Source**, **Drain**, **Gate**, and **Body**. Between source and drain lies the semiconductor substrate, while the gate is separated by an ultra-thin insulating oxide layer (SiO₂). Thus, virtually no DC current enters the gate; it is strictly controlled by an electric field.',
        'Its operation mimics a water valve: applying sufficient voltage to the Gate attracts electrons beneath it, temporarily forming a conductive **Channel** between Source and Drain. Current then flows (Switch ON, representing 1). Removing gate voltage collapses the channel, cutting current (Switch OFF, representing 0).',
        'Modern advanced nodes (3nm, 2nm FinFET, GAAFET) shrink MOSFETs to nanoscale dimensions. Tens of billions or hundreds of billions of these microscopic switches on a fingernail-sized chip switch billions of times per second—the physical magic underlying CPUs, GPUs, and AI.'
      ],
      keyPoints: [
        'The Gate is insulated by a thin oxide dielectric (SiO₂ / high-k), using an electric field rather than DC gate current to switch.',
        'A conductive channel forms between Source and Drain once gate voltage exceeds the threshold voltage (Vth).',
        'Pairing NMOS and PMOS builds CMOS inverters and logic gates with near-zero static power dissipation.'
      ],
      conceptTitle: 'Field Effect and Nanoscale Switching',
      conceptDesc: 'MOSFETs use gate electric fields to control channel conductivity, achieving near-zero static power consumption and serving as the core engine driving Moore\'s Law.',
      relatedLab: {
        path: '/lab/transistor',
        badge: 'MUST-TRY LAB · MOSFET & CMOS',
        title: 'Try It Live: Transistor & CMOS Simulator',
        description: 'Slide Vgs past the 0.6V threshold to watch the inversion channel appear, then switch to the CMOS Inverter tab to see how two transistors form a NOT gate.',
        ctaLabel: 'Launch Transistor & CMOS Lab'
      },
      quiz: [
        {
          question: 'Which MOSFET terminal uses an electric field across an insulating oxide to turn the conducting channel on or off?',
          options: [
            'Source',
            'Gate',
            'External package pin'
          ],
          correctIndex: 1,
          explanation: 'The Gate sits above an insulating oxide layer; applying voltage above Vth induces a conductive channel below.'
        },
        {
          question: 'Why do modern processors rely on CMOS (complementary NMOS + PMOS) logic?',
          options: [
            'One transistor is always off in steady states, drastically cutting static power and heat',
            'CMOS requires no semiconductor material at all',
            'CMOS only processes analog audio signals'
          ],
          correctIndex: 0,
          explanation: 'In steady 0 or 1 states, PMOS and NMOS do not conduct simultaneously, keeping static leakage tiny even with billions of transistors.'
        }
      ]
    }
  }
];

export function getArticleById(id: string): LessonArticle | undefined {
  return learnArticles.find(article => article.id === id);
}
