export type StepKind = 'lesson' | 'lab' | 'process' | 'atlas';

export interface RoadmapStep {
  id: string;
  code: string;
  kind: StepKind;
  route: string;
  anchorId?: string;
  relatedLabRoute?: string;
  zh: {
    title: string;
    description: string;
    duration: string;
    badge: string;
    actionLabel: string;
    labHint?: string;
  };
  en: {
    title: string;
    description: string;
    duration: string;
    badge: string;
    actionLabel: string;
    labHint?: string;
  };
}

export interface LearningStage {
  id: 'stage-1' | 'stage-2' | 'stage-3';
  number: string;
  zh: {
    title: string;
    subtitle: string;
    goal: string;
  };
  en: {
    title: string;
    subtitle: string;
    goal: string;
  };
  steps: RoadmapStep[];
}

export const learningStages: LearningStage[] = [
  {
    id: 'stage-1',
    number: 'STAGE 01',
    zh: {
      title: '物理與材料基礎',
      subtitle: '從原子能帶到可調控的半導體晶圓',
      goal: '理解為什麼「矽」能透過能隙與摻雜變成可控導電材料。'
    },
    en: {
      title: 'Physics & Material Foundations',
      subtitle: 'From atomic energy bands to tunable silicon substrates',
      goal: 'Understand why band gaps and doping make silicon controllable.'
    },
    steps: [
      {
        id: '01',
        code: '01',
        kind: 'lesson',
        route: '/learn/01',
        relatedLabRoute: '/lab/band-gap',
        zh: {
          title: '導體、絕緣體與半導體',
          description: '認識能帶與能隙（Band Gap），了解為什麼晶片不能只用銅或玻璃製造。',
          duration: '4 分鐘',
          badge: '核心課程',
          actionLabel: '閱讀第 01 課',
          labHint: '搭配：能帶結構模擬器'
        },
        en: {
          title: 'Conductors, Insulators, and Semiconductors',
          description: 'Learn Energy Band Theory and why chips cannot be built from pure copper or glass alone.',
          duration: '4 min',
          badge: 'Core Lesson',
          actionLabel: 'Read Lesson 01',
          labHint: 'Lab: Band Gap Simulator'
        }
      },
      {
        id: 'lab-band-gap',
        code: 'LAB 1',
        kind: 'lab',
        route: '/lab/band-gap',
        zh: {
          title: '實作：能帶結構與電子躍遷模擬器',
          description: '親自調整溫度（K）與光照，比較矽、鍺、銅與金剛石的載子躍遷差異。',
          duration: '3 分鐘',
          badge: '互動模擬',
          actionLabel: '開啟能帶模擬器'
        },
        en: {
          title: 'Lab: Band Gap & Electron Excitation Simulator',
          description: 'Adjust temperature and light to compare electron excitation across Si, Ge, Cu, and diamond.',
          duration: '3 min',
          badge: 'Interactive Lab',
          actionLabel: 'Open Band Gap Lab'
        }
      },
      {
        id: '02',
        code: '02',
        kind: 'lesson',
        route: '/learn/02',
        relatedLabRoute: '/manufacturing',
        zh: {
          title: '矽晶體與共價鍵',
          description: '揭開矽原子四價鍵結與 9N 超純單晶晶格的穩定秘密。',
          duration: '4 分鐘',
          badge: '核心課程',
          actionLabel: '閱讀第 02 課',
          labHint: '延伸：柴氏拉晶製程'
        },
        en: {
          title: 'Silicon Crystals and Covalent Bonds',
          description: 'Explore silicon’s four valence electrons and ultra-pure diamond cubic lattice.',
          duration: '4 min',
          badge: 'Core Lesson',
          actionLabel: 'Read Lesson 02',
          labHint: 'Next: Crystal Growth Fab'
        }
      },
      {
        id: '03',
        code: '03',
        kind: 'lesson',
        route: '/learn/03',
        zh: {
          title: 'P 型與 N 型半導體',
          description: '摻入微量硼或磷，精準創造自由電子與電洞兩種導電載子。',
          duration: '4 分鐘',
          badge: '核心課程',
          actionLabel: '閱讀第 03 課'
        },
        en: {
          title: 'P-type and N-type Semiconductors',
          description: 'See how trace boron or phosphorus doping engineers free electrons and holes.',
          duration: '4 min',
          badge: 'Core Lesson',
          actionLabel: 'Read Lesson 03'
        }
      }
    ]
  },
  {
    id: 'stage-2',
    number: 'STAGE 02',
    zh: {
      title: '元件開關與數位邏輯',
      subtitle: '從單向二極體到數百億顆電晶體組成的運算電路',
      goal: '看懂電晶體如何用電壓開關出 0 與 1，並串接成加法器。'
    },
    en: {
      title: 'Devices & Digital Logic',
      subtitle: 'From one-way diodes to transistor-powered logic circuits',
      goal: 'Connect MOSFET voltage switching directly to CMOS and Boolean adders.'
    },
    steps: [
      {
        id: '04',
        code: '04',
        kind: 'lesson',
        route: '/learn/04',
        zh: {
          title: 'PN 接面與二極體',
          description: 'P 型與 N 型接合形成耗盡區，實現電流單向通行的電子止逆閥。',
          duration: '5 分鐘',
          badge: '核心課程',
          actionLabel: '閱讀第 04 課'
        },
        en: {
          title: 'PN Junction and Diode',
          description: 'Discover how depletion regions form a one-way electrical valve.',
          duration: '5 min',
          badge: 'Core Lesson',
          actionLabel: 'Read Lesson 04'
        }
      },
      {
        id: '05',
        code: '05',
        kind: 'lesson',
        route: '/learn/05',
        anchorId: 'transistor',
        relatedLabRoute: '/lab/transistor',
        zh: {
          title: 'MOSFET：數位世界的微型開關',
          description: '認識閘極電場如何感應出通道，讓微小訊號控制 0 與 1 的開關切換。',
          duration: '5 分鐘',
          badge: '核心課程',
          actionLabel: '閱讀第 05 課',
          labHint: '搭配：MOSFET 與 CMOS 模擬器'
        },
        en: {
          title: 'MOSFET: The Microscopic Switch of the Digital World',
          description: 'Learn how gate electric fields create channels to switch digital 0s and 1s.',
          duration: '5 min',
          badge: 'Core Lesson',
          actionLabel: 'Read Lesson 05',
          labHint: 'Lab: Transistor & CMOS'
        }
      },
      {
        id: 'lab-transistor',
        code: 'LAB 2',
        kind: 'lab',
        route: '/lab/transistor',
        zh: {
          title: '實作：MOSFET 與 CMOS 動態模擬器',
          description: '操控 Vgs 觀察通道反轉層，並切換互補式 CMOS 反相器驗證 NOT 邏輯。',
          duration: '4 分鐘',
          badge: '互動模擬',
          actionLabel: '開啟電晶體模擬器'
        },
        en: {
          title: 'Lab: MOSFET & CMOS Inverter Simulator',
          description: 'Modulate Vgs to watch inversion channels form and test a complementary CMOS inverter.',
          duration: '4 min',
          badge: 'Interactive Lab',
          actionLabel: 'Open Transistor Lab'
        }
      },
      {
        id: 'lab-logic-gates',
        code: 'LAB 3',
        kind: 'lab',
        route: '/lab/logic-gates',
        zh: {
          title: '實作：邏輯閘與 4 位元加法器實驗室',
          description: '從單一 AND / XOR 閘出發，組裝半加器、全加器與 4 位元 ALU 運算器。',
          duration: '5 分鐘',
          badge: '互動模擬',
          actionLabel: '進入邏輯閘實驗室'
        },
        en: {
          title: 'Lab: Logic Gates & 4-Bit Adder Lab',
          description: 'Experiment with Boolean gates, half/full adders, and a 4-bit ripple-carry ALU.',
          duration: '5 min',
          badge: 'Interactive Lab',
          actionLabel: 'Open Logic Gates Lab'
        }
      }
    ]
  },
  {
    id: 'stage-3',
    number: 'STAGE 03',
    zh: {
      title: '晶圓製造與產業全景',
      subtitle: '從無塵室微影製程、良率經濟學到全球半導體生態',
      goal: '把物理與電路知識放回真實世界，看懂晶片如何量產與演進。'
    },
    en: {
      title: 'Fab Process & Industry Atlas',
      subtitle: 'From cleanroom lithography and wafer yield to the global supply chain',
      goal: 'Connect device physics to real-world fabrication, economics, and Moore’s Law.'
    },
    steps: [
      {
        id: 'page-manufacturing',
        code: 'FAB',
        kind: 'process',
        route: '/manufacturing',
        zh: {
          title: '晶片製造工藝：從石英砂到封裝測試',
          description: '透過互動動態圖解，一次掌握純化長晶、切片、沉積、微影蝕刻到封裝的六大階段。',
          duration: '5 分鐘',
          badge: '製程圖解',
          actionLabel: '探索晶片製造工藝'
        },
        en: {
          title: 'Chip Manufacturing: From Sand to Packaged Die',
          description: 'Walk through the six fab stages from Czochralski crystal pulling to lithography and packaging.',
          duration: '5 min',
          badge: 'Process Visual',
          actionLabel: 'Explore Manufacturing'
        }
      },
      {
        id: 'lab-wafer-yield',
        code: 'LAB 4',
        kind: 'lab',
        route: '/lab/wafer-yield',
        zh: {
          title: '實作：晶圓良率與晶粒成本計算機',
          description: '調整晶粒面積與缺陷密度，試算一片 12 吋晶圓能產出幾顆 AI GPU 或手機 SoC。',
          duration: '4 分鐘',
          badge: '互動模擬',
          actionLabel: '開啟良率計算機'
        },
        en: {
          title: 'Lab: Wafer Yield & Die Cost Calculator',
          description: 'Tune die size and defect density to simulate good dies per 300mm wafer.',
          duration: '4 min',
          badge: 'Interactive Lab',
          actionLabel: 'Open Yield Calculator'
        }
      },
      {
        id: 'page-ecosystem',
        code: 'ATLAS',
        kind: 'atlas',
        route: '/ecosystem',
        zh: {
          title: '半導體產業鏈與分工全景圖',
          description: '認識 EDA 工具、IC 設計、設備材料、晶圓代工到 OSAT 封測的全球分工結構。',
          duration: '4 分鐘',
          badge: '產業圖譜',
          actionLabel: '查看產業全景圖'
        },
        en: {
          title: 'Semiconductor Industry Value Chain',
          description: 'Map out EDA, fabless design, equipment, pure-play foundry, and OSAT roles.',
          duration: '4 min',
          badge: 'Industry Atlas',
          actionLabel: 'Explore Ecosystem'
        }
      },
      {
        id: 'page-timeline',
        code: '1947+',
        kind: 'atlas',
        route: '/timeline',
        zh: {
          title: '摩爾定律與半導體演進時間軸',
          description: '回顧從 1947 年第一顆點接觸電晶體到 2nm GAAFET 與 AI 晶片的微縮歷史。',
          duration: '4 分鐘',
          badge: '演進脈絡',
          actionLabel: '瀏覽演進時間軸'
        },
        en: {
          title: "Moore's Law & Silicon Evolution Timeline",
          description: 'Trace chip scaling from the 1947 Bell Labs transistor to modern 2nm GAAFETs.',
          duration: '4 min',
          badge: 'History Timeline',
          actionLabel: 'Explore Timeline'
        }
      }
    ]
  }
];

export const allRoadmapSteps: RoadmapStep[] = learningStages.flatMap((stage) => stage.steps);

export function getRoadmapStepById(id: string): RoadmapStep | undefined {
  return allRoadmapSteps.find((step) => step.id === id);
}
