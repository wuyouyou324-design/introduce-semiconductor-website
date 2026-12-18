import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../src/App';

beforeEach(() => {
  window.scrollTo = vi.fn();
  window.localStorage.clear();
  window.history.pushState({}, '', '/');
});

describe('Introduce Semiconductor Website Comprehensive Tests', () => {
  it('renders homepage correctly with hero and learning paths', () => {
    render(<App />);
    expect(screen.getAllByText('半導體啟蒙基地')[0]).toBeDefined();
    expect(screen.getByText('探索微小世界中的')).toBeDefined();
    expect(screen.getByText('核心學習路徑')).toBeDefined();
    expect(screen.getByText('熱門科普主題')).toBeDefined();
  });

  it('navigates to learn page when learning path or nav link is clicked', () => {
    render(<App />);
    const learnButtons = screen.getAllByText('學習路徑');
    fireEvent.click(learnButtons[0]);
    expect(screen.getByRole('heading', { name: '半導體基礎學習' })).toBeDefined();
  });

  it('navigates to individual article when a learning lesson card is clicked', () => {
    render(<App />);
    const learnButtons = screen.getAllByText('學習路徑');
    fireEvent.click(learnButtons[0]);
    
    // Click on the first lesson card
    const articleLink = screen.getByText('導體、絕緣體與半導體');
    fireEvent.click(articleLink);

    // Verify we are inside the article view
    expect(screen.getByRole('heading', { name: '導體、絕緣體與半導體' })).toBeDefined();
    expect(screen.getByText('能隙（Band Gap）決定材料的開關潛力')).toBeDefined();
    expect(screen.getByRole('heading', { name: '常見材料能隙與晶片應用對照表（300 K）' })).toBeDefined();
    expect(screen.getByRole('heading', { name: '常見迷思破解' })).toBeDefined();
    expect(screen.getByText('← 返回學習列表')).toBeDefined();
  });

  it('renders three-stage roadmap, filters stages, and persists progress in localStorage', () => {
    render(<App />);
    fireEvent.click(screen.getAllByText('學習路徑')[0]);

    expect(screen.getByText('物理與材料基礎')).toBeDefined();
    expect(screen.getByText('元件開關與數位邏輯')).toBeDefined();
    expect(screen.getByText('晶圓製造與產業全景')).toBeDefined();

    // Filter to Stage 02
    fireEvent.click(screen.getByRole('tab', { name: /STAGE 02/ }));
    expect(screen.getByText('元件開關與數位邏輯')).toBeDefined();
    expect(screen.queryByText('物理與材料基礎')).toBeNull();

    // Back to All 3 Stages
    fireEvent.click(screen.getByRole('tab', { name: /全部三階段/ }));
    const markDoneButtons = screen.getAllByRole('button', { name: /標記完成/ });
    fireEvent.click(markDoneButtons[0]);
    expect(screen.getByText('已完成 1 / 17 個學習單元')).toBeDefined();

    // Reset progress
    fireEvent.click(screen.getByRole('button', { name: '重設進度' }));
    expect(screen.getByText('準備開始你的半導體三階段探索')).toBeDefined();
  });

  it('supports article quiz auto-completion, related lab CTA, and next lesson navigation', () => {
    window.history.pushState({}, '', '/learn/01');
    render(<App />);

    // Two-column curriculum sidebar and related lab CTA
    expect(screen.getByRole('complementary', { name: '學習路徑章節目錄' })).toBeDefined();
    expect(screen.getByRole('button', { name: /前往能帶結構模擬器/ })).toBeDefined();

    // Answer all 3 micro-quiz questions correctly
    fireEvent.click(screen.getByRole('radio', { name: /因為銅的能帶重疊/ }));
    fireEvent.click(screen.getByRole('radio', { name: /能隙較小導致室溫與高溫下熱激發產生的本徵載子過多/ }));
    fireEvent.click(screen.getByRole('radio', { name: /因為寬能隙（>3.2 eV）能承受更高的崩潰電場/ }));
    expect(screen.getByText('3 / 3 答對')).toBeDefined();
    expect(screen.getByText(/本課觀念檢核全數通過/)).toBeDefined();

    // Navigate to Lesson 02 via Next Lesson button
    fireEvent.click(screen.getByRole('button', { name: /下一課/ }));
    expect(screen.getByRole('heading', { name: '矽晶體與共價鍵' })).toBeDefined();

    // Navigate to Band Gap Lab via related lab CTA or sidebar; test previous lesson navigation
    fireEvent.click(screen.getByRole('button', { name: /上一課/ }));
    expect(screen.getByRole('heading', { name: '導體、絕緣體與半導體' })).toBeDefined();
  });

  it('navigates to logic gates lab page and can switch to wafer yield lab', () => {
    render(<App />);
    const labButtons = screen.getAllByText('邏輯閘實驗室');
    fireEvent.click(labButtons[0]);
    expect(screen.getByRole('heading', { name: '邏輯閘實驗室' })).toBeDefined();

    // Click on Wafer Yield tab
    const waferTab = screen.getByText(/晶圓良率計算機/);
    fireEvent.click(waferTab);
    expect(screen.getByRole('heading', { name: '晶圓良率與晶粒計算機' })).toBeDefined();
    expect(screen.getByText(/總毛晶粒數 \(DPW\)/)).toBeDefined();
    expect(screen.getAllByText(/超大 AI 晶片|超級 AI 晶片/)[0]).toBeDefined();
  });

  it('navigates to manufacturing page and switches process steps with visualizer using step IDs', () => {
    render(<App />);
    const mfgButtons = screen.getAllByText('晶片製造');
    fireEvent.click(mfgButtons[0]);
    expect(screen.getByRole('heading', { name: '晶片製造工藝' })).toBeDefined();
    expect(screen.getByText('製程視覺化動態模擬')).toBeDefined();

    // Click on step 2: 切片與拋光
    const step2Button = screen.getByRole('tab', { name: /切片與拋光/ });
    fireEvent.click(step2Button);
    expect(screen.getByText('當前製程階段：Step 02')).toBeDefined();
  });

  it('navigates to glossary page', () => {
    render(<App />);
    const glossaryButtons = screen.getAllByText('詞彙表');
    fireEvent.click(glossaryButtons[0]);
    expect(screen.getByRole('heading', { name: '半導體詞彙表' })).toBeDefined();
  });

  it('switches language between Chinese and English', () => {
    render(<App />);
    const langToggleBtn = screen.getByRole('button', { name: /切換語言 \/ Switch Language/i });
    fireEvent.click(langToggleBtn);
    expect(screen.getAllByText('Semiconductor Ignition Base')[0]).toBeDefined();
    fireEvent.click(langToggleBtn);
    expect(screen.getAllByText('半導體啟蒙基地')[0]).toBeDefined();
  });

  it('searches courses, glossary terms, and labs and navigates to the selected result', () => {
    render(<App />);
    const openSearch = () => fireEvent.click(screen.getByRole('button', { name: '全站搜尋' }));
    const search = (query: string) => {
      fireEvent.change(screen.getByRole('searchbox', { name: '搜尋課程、術語與實驗室' }), {
        target: { value: query },
      });
    };

    openSearch();
    search('MOSFET');
    fireEvent.click(screen.getByRole('button', { name: /MOSFET.*課程/ }));
    expect(screen.getByRole('heading', { name: 'MOSFET：數位世界的微型開關' })).toBeDefined();

    openSearch();
    search('摻雜');
    fireEvent.click(screen.getByRole('button', { name: '摻雜, 術語' }));
    expect(screen.getByRole('heading', { name: '半導體詞彙表' })).toBeDefined();
    expect(screen.getByRole('heading', { name: '摻雜' })).toBeDefined();

    openSearch();
    search('晶圓良率計算機');
    fireEvent.click(screen.getByRole('button', { name: /晶圓良率與晶粒成本計算機.*實驗室/ }));
    expect(screen.getByRole('heading', { name: '晶圓良率與晶粒計算機' })).toBeDefined();
  });

  it('toggles theme between light and dark', () => {
    render(<App />);
    const themeBtn = screen.getByRole('button', { name: /切換深淺模式|Toggle Theme/i });
    fireEvent.click(themeBtn);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    fireEvent.click(themeBtn);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  it('renders 404 Not Found page for unknown routes', () => {
    window.history.pushState({}, '', '/unknown-route-test');
    render(<App />);
    expect(screen.getByText(/404 - 找不到頁面|Page Not Found/i)).toBeDefined();
  });

  it('interacts with logic gates lab truth table and input toggles', () => {
    render(<App />);
    const labButtons = screen.getAllByText('邏輯閘實驗室');
    fireEvent.click(labButtons[0]);
    expect(screen.getByRole('heading', { name: '邏輯閘實驗室' })).toBeDefined();

    expect(screen.getByText(/真值表/)).toBeDefined();
    const inputAButton = screen.getByRole('button', { name: /輸入 A/i });
    fireEvent.click(inputAButton);
  });

  it('interacts with full adder and 4-bit adder circuit lab', () => {
    render(<App />);
    const labButtons = screen.getAllByText('邏輯閘實驗室');
    fireEvent.click(labButtons[0]);

    // Switch to circuit tab
    const circuitTab = screen.getByText('串接電路與半加器');
    fireEvent.click(circuitTab);

    // Switch to full-adder
    const fullAdderBtn = screen.getByText(/全加器/);
    fireEvent.click(fullAdderBtn);
    expect(screen.getAllByText(/進位輸入 \(Cin\)/)[0]).toBeDefined();

    // Switch to 4-bit adder
    const fourBitBtn = screen.getByText(/4 位元連鎖進位加減運算器/);
    fireEvent.click(fourBitBtn);
    expect(screen.getByText(/輸入 A \(4 位元\)/)).toBeDefined();
    expect(screen.getByText(/4-Bit Ripple Carry Adder/)).toBeDefined();
  });

  it('navigates to transistor & CMOS lab and interacts with components', () => {
    render(<App />);
    const labButtons = screen.getAllByText('邏輯閘實驗室');
    fireEvent.click(labButtons[0]);

    // Click on Transistor & CMOS tab
    const transistorTab = screen.getByText(/電晶體與 CMOS 模擬/);
    fireEvent.click(transistorTab);
    expect(screen.getByRole('heading', { name: 'MOSFET 與 CMOS 動態模擬器' })).toBeDefined();
    expect(screen.getByText(/電晶體偏壓控制/)).toBeDefined();

    // Switch to CMOS Inverter subtab
    const cmosSubTab = screen.getByText(/互補式 CMOS 反相器/);
    fireEvent.click(cmosSubTab);
    expect(screen.getByText(/CMOS 輸入訊號切換/)).toBeDefined();
    expect(screen.getByText(/Vout = 1/)).toBeDefined();

    // Toggle Vin to 1
    const btnHigh = screen.getByText(/輸入高電位/);
    fireEvent.click(btnHigh);
    expect(screen.getByText(/Vout = 0/)).toBeDefined();
  });

  it('navigates to semiconductor ecosystem page and switches supply chain nodes', () => {
    render(<App />);
    const ecoButtons = screen.getAllByText('產業生態');
    fireEvent.click(ecoButtons[0]);
    expect(screen.getByRole('heading', { name: '半導體產業鏈與分工全景圖' })).toBeDefined();

    // Click on EDA & IP stage
    expect(screen.getByRole('button', { name: /終端應用/ })).toBeDefined();
    const edaNode = screen.getByRole('button', { name: /EDA 與 IP/ });
    fireEvent.click(edaNode);
    expect(screen.getAllByText(/Synopsys \(新思科技\)/)[0]).toBeDefined();
    expect(screen.getByText(/產業最上游/)).toBeDefined();
  });

  it('navigates to moores law timeline page and switches milestones', () => {
    render(<App />);
    const timelineButtons = screen.getAllByText('摩爾定律時間軸');
    fireEvent.click(timelineButtons[0]);
    expect(screen.getByRole('heading', { name: '摩爾定律與半導體演進時間軸' })).toBeDefined();
    expect(screen.getByText('台積電創立')).toBeDefined();

    // Click on 1971 node (use getAllByText and pick the timeline-year button)
    const node1971 = screen.getAllByText('1971')[0];
    fireEvent.click(node1971);
    expect(screen.getByRole('heading', { name: /Intel 4004/ })).toBeDefined();
    expect(screen.getAllByText('2,300 顆')[0]).toBeDefined();

    // Switch to English and verify timeline short label is localized
    fireEvent.click(screen.getByRole('button', { name: /切換語言 \/ Switch Language/i }));
    expect(screen.getByText('TSMC Founded')).toBeDefined();
  });

  it('toggles mobile lesson directory in LearnArticlePage', () => {
    window.history.pushState({}, '', '/learn/01');
    render(<App />);
    const dirToggle = screen.getByRole('button', { name: /課程章節目錄/ });
    expect(dirToggle.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(dirToggle);
    expect(dirToggle.getAttribute('aria-expanded')).toBe('true');
  });

  it('navigates to band gap simulator lab and interacts with materials and light', () => {
    render(<App />);
    const labButtons = screen.getAllByText('邏輯閘實驗室');
    fireEvent.click(labButtons[0]);

    // Click on Band Gap tab
    const bandGapTab = screen.getByText(/能帶理論與電子躍遷/);
    fireEvent.click(bandGapTab);
    expect(screen.getByRole('heading', { name: '能帶結構模擬器' })).toBeDefined();
    expect(screen.getByText(/控制面板/)).toBeDefined();

    // Switch material to Germanium (Ge)
    const geBtn = screen.getByText(/鍺 \(Ge\)/);
    fireEvent.click(geBtn);
    expect(screen.getByText(/0.624 eV/)).toBeDefined();

    // Toggle Light ON
    const lightBtn = screen.getByText(/光照關閉/);
    fireEvent.click(lightBtn);
    expect(screen.getByText(/光照開啟/)).toBeDefined();
  });

  it('interacts with hero silicon logic stage and switches gates/inputs', () => {
    render(<App />);
    expect(screen.getByRole('img', { name: '1 XOR 0 = 1' })).toBeDefined();

    const andGateBtn = screen.getByRole('button', { name: 'AND' });
    fireEvent.click(andGateBtn);
    expect(screen.getByRole('img', { name: '1 AND 0 = 0' })).toBeDefined();

    const inBBtn = screen.getByRole('button', { name: /IN B/i });
    fireEvent.click(inBBtn);
    expect(screen.getByRole('img', { name: '1 AND 1 = 1' })).toBeDefined();
  });

  it('renders Stage 02 and Stage 03 lessons 06-10 with diagrams, comparison tables, and sequential navigation', () => {
    window.history.pushState({}, '', '/learn/05');
    render(<App />);

    expect(screen.getByRole('heading', { name: 'MOSFET：數位世界的微型開關' })).toBeDefined();

    // 05 -> 06
    fireEvent.click(screen.getByRole('button', { name: /下一課/ }));
    expect(screen.getByRole('heading', { name: '從 CMOS 反相器到布林邏輯閘' })).toBeDefined();
    expect(screen.getByRole('img', { name: 'CMOS NAND 與 NOR 電晶體拓撲對比圖' })).toBeDefined();
    expect(screen.getByRole('button', { name: /進入邏輯閘實驗室/ })).toBeDefined();

    // 06 -> 07
    fireEvent.click(screen.getByRole('button', { name: /下一課/ }));
    expect(screen.getByRole('heading', { name: '記憶體元件物理：SRAM、DRAM 與 Flash' })).toBeDefined();
    expect(screen.getByRole('img', { name: '6T SRAM、1T1C DRAM 與浮閘快閃記憶單元結構對比圖' })).toBeDefined();
    expect(screen.getByRole('heading', { name: '三大半導體記憶體物理結構與特性對比表：SRAM vs DRAM vs NAND Flash' })).toBeDefined();

    // 07 -> 08
    fireEvent.click(screen.getByRole('button', { name: /下一課/ }));
    expect(screen.getByRole('heading', { name: '黃光微影物理：DUV 到 EUV 的解析度極限' })).toBeDefined();
    expect(screen.getByRole('img', { name: 'DUV 穿透式浸潤微影與 EUV 全反射布拉格光學路徑對比圖' })).toBeDefined();

    // 08 -> 09
    fireEvent.click(screen.getByRole('button', { name: /下一課/ }));
    expect(screen.getByRole('heading', { name: '薄膜沉積、蝕刻與金屬互連' })).toBeDefined();
    expect(screen.getByRole('img', { name: '薄膜沉積 ALD、各向異性 RIE 蝕刻與銅大馬士革製程示意圖' })).toBeDefined();

    // 09 -> 10
    fireEvent.click(screen.getByRole('button', { name: /下一課/ }));
    expect(screen.getByRole('heading', { name: '良率經濟學、先進封裝與 Chiplet 時代' })).toBeDefined();
    expect(screen.getByRole('img', { name: '單一大晶片光罩極限與 2.5D CoWoS 先進封裝 Chiplet 對比圖' })).toBeDefined();
    expect(screen.getByRole('button', { name: /進入晶圓良率計算機/ })).toBeDefined();
    expect(screen.getByRole('button', { name: /下一站實作/ })).toBeDefined();
  });

  it('completes micro-quiz in new lessons 06 and 10 and records progress', () => {
    window.history.pushState({}, '', '/learn/06');
    render(<App />);

    fireEvent.click(screen.getByRole('radio', { name: /PMOS 並聯上拉、NMOS 串聯下拉/ }));
    fireEvent.click(screen.getByRole('radio', { name: /因為 NAND 只需 4 顆電晶體/ }));
    fireEvent.click(screen.getByRole('radio', { name: /總負載電容 CL 大幅增加/ }));
    fireEvent.click(screen.getByRole('radio', { name: /讓所有邏輯閘具備統一高度與電源軌介面/ }));
    expect(screen.getByText('4 / 4 答對')).toBeDefined();
    expect(screen.getByText(/本課觀念檢核全數通過/)).toBeDefined();

    // Verify Lesson 10 quiz as well
    fireEvent.click(screen.getByRole('button', { name: /良率經濟學、先進封裝與 Chiplet 時代/ }));
    fireEvent.click(screen.getByRole('radio', { name: /因為面積越大，單片晶圓能切的總顆數/ }));
    fireEvent.click(screen.getByRole('radio', { name: /微影曝光機單次投影掃描的最大光罩成像面積天花板/ }));
    fireEvent.click(screen.getByRole('radio', { name: /突破單顆光罩面積與低良率限制/ }));
    expect(screen.getByText('3 / 3 答對')).toBeDefined();
  });
});
