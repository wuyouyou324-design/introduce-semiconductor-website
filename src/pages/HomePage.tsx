import type { ComponentType, SVGProps } from 'react';
import { useRouter } from '../app/useRouter';
import { useLanguage } from '../app/useLanguage';
import { HeroSiliconStage } from '../features/home/HeroSiliconStage';
import {
  IconBarChart,
  IconBookOpen,
  IconCpu,
  IconFactory,
  IconLightbulb,
  IconSliders,
  IconTrendingUp,
  IconZap,
} from '../components/ui/Icons';
import './HomePage.css';

type IconComponent = ComponentType<SVGProps<SVGSVGElement> & { size?: number | string }>;

const learningPathConfig: Record<string, { icon: IconComponent; path: string }> = {
  basics: { icon: IconBookOpen, path: '/learn' },
  logicGates: { icon: IconZap, path: '/lab/logic-gates' },
  manufacturing: { icon: IconFactory, path: '/manufacturing' },
};

const featuredTopicConfig: Record<string, string> = {
  semiconductor: '/glossary#semiconductor',
  wafer: '/manufacturing#wafer',
  transistor: '/learn#transistor',
};

export function HomePage() {
  const { navigate } = useRouter();
  const { language, t } = useLanguage();
  const isZh = language === 'zh';

  const learningPaths = t.learningPaths.map((item) => ({
    ...item,
    ...learningPathConfig[item.id],
  }));

  const featuredTopics = t.featuredTopicsList.map((topic) => ({
    ...topic,
    path: featuredTopicConfig[topic.id],
  }));

  const quickLabs = [
    {
      path: '/lab/wafer-yield',
      icon: IconBarChart,
      code: 'DPW · YIELD',
      title: isZh ? '晶圓良率與晶粒成本' : 'Wafer Yield & DPW',
      desc: isZh ? '調整晶粒尺寸與缺陷密度，即時試算一片 12 吋晶圓的產出。' : 'Tune die size & defect density to simulate 300mm wafer output.',
    },
    {
      path: '/lab/transistor',
      icon: IconCpu,
      code: 'MOSFET · CMOS',
      title: isZh ? '電晶體與反相器模擬' : 'MOSFET & CMOS Lab',
      desc: isZh ? '控制閘極偏壓，觀察反轉層通道與互補式開關動作。' : 'Modulate gate voltage and watch inversion channels switch.',
    },
    {
      path: '/lab/band-gap',
      icon: IconSliders,
      code: 'Eg · 1.12 eV',
      title: isZh ? '能帶躍遷與材料光電' : 'Band Gap Simulator',
      desc: isZh ? '比較矽、鍺、銅與金剛石在不同溫度與光照下的導電率。' : 'Compare Si, Ge, Cu, and diamond under heat & light.',
    },
    {
      path: '/ecosystem',
      icon: IconTrendingUp,
      code: 'EDA → OSAT',
      title: isZh ? '半導體產業鏈分工' : 'Industry Value Chain',
      desc: isZh ? '從 EDA、無廠設計到晶圓代工與先進封裝的完整角色圖譜。' : 'Explore EDA, fabless design, foundry, and packaging.',
    },
  ];

  const basicsPath = learningPaths.find((item) => item.id === 'basics');
  const logicPath = learningPaths.find((item) => item.id === 'logicGates');
  const mfgPath = learningPaths.find((item) => item.id === 'manufacturing');

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <span className="hero-badge">{t.homeBadge}</span>
            <h1 className="hero-title">
              {t.homeTitlePrefix}
              <span className="highlight">{t.homeTitleHighlight}</span>
            </h1>
            <p className="hero-description">{t.homeDescription}</p>
            <div className="hero-buttons">
              <button type="button" className="btn-primary" onClick={() => navigate('/learn')}>
                {t.startExplore}
              </button>
              <button type="button" className="btn-secondary" onClick={() => navigate('/lab/logic-gates')}>
                {t.logicGatesLab}
              </button>
            </div>
            <div className="hero-metrics" aria-label={isZh ? '平台學習模組概覽' : 'Platform modules summary'}>
              <div className="hero-metric">
                <strong>04</strong>
                <span>{isZh ? '互動模擬實驗' : 'Interactive Labs'}</span>
              </div>
              <div className="hero-metric-divider" aria-hidden="true" />
              <div className="hero-metric">
                <strong>06</strong>
                <span>{isZh ? '晶圓製造階段' : 'Fab Stages'}</span>
              </div>
              <div className="hero-metric-divider" aria-hidden="true" />
              <div className="hero-metric">
                <strong>1947–2026</strong>
                <span>{isZh ? '製程演進軸' : 'Silicon Timeline'}</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <HeroSiliconStage language={language} onOpenLab={() => navigate('/lab/logic-gates')} />
          </div>
        </div>
      </section>

      <section className="paths-section">
        <div className="section-container">
          <div className="section-header">
            <span className="section-eyebrow">LEARNING MODULES</span>
            <h2>{t.corePaths}</h2>
            <p>{t.corePathsSub}</p>
          </div>

          <div className="bento-grid">
            {basicsPath && (
              <button
                type="button"
                className="bento-card bento-featured bento-span-7"
                onClick={() => navigate(basicsPath.path)}
              >
                <div className="bento-card-main">
                  <div className="path-card-top">
                    <div className="path-icon" aria-hidden="true">
                      <basicsPath.icon size={20} />
                    </div>
                    <span className="path-tag">{basicsPath.tag}</span>
                  </div>
                  <h3>{basicsPath.title}</h3>
                  <p>{basicsPath.description}</p>
                  <span className="path-action">
                    {t.learnMore} <span aria-hidden="true">→</span>
                  </span>
                </div>

                <div className="bento-mini-preview" aria-hidden="true">
                  <div className="band-preview-label">CONDUCTIVITY SPECTRUM</div>
                  <div className="band-preview-rows">
                    <div className="band-row">
                      <span>Cu</span>
                      <div className="band-bar"><i className="band-fill-conductor" /></div>
                      <em>0 eV</em>
                    </div>
                    <div className="band-row band-row-highlight">
                      <span>Si</span>
                      <div className="band-bar"><i className="band-fill-semi" /></div>
                      <em>1.12 eV</em>
                    </div>
                    <div className="band-row">
                      <span>SiO₂</span>
                      <div className="band-bar"><i className="band-fill-insulator" /></div>
                      <em>9.0 eV</em>
                    </div>
                  </div>
                </div>
              </button>
            )}

            {logicPath && (
              <button
                type="button"
                className="bento-card bento-span-5"
                onClick={() => navigate(logicPath.path)}
              >
                <div className="path-card-top">
                  <div className="path-icon" aria-hidden="true">
                    <logicPath.icon size={20} />
                  </div>
                  <span className="path-tag">{logicPath.tag}</span>
                </div>
                <h3>{logicPath.title}</h3>
                <p>{logicPath.description}</p>
                <div className="truth-chips" aria-hidden="true">
                  <span>0⊕0 = 0</span>
                  <span className="truth-chip-on">0⊕1 = 1</span>
                  <span className="truth-chip-on">1⊕0 = 1</span>
                  <span>1⊕1 = 0</span>
                </div>
                <span className="path-action">
                  {t.learnMore} <span aria-hidden="true">→</span>
                </span>
              </button>
            )}

            {mfgPath && (
              <button
                type="button"
                className="bento-card bento-span-5"
                onClick={() => navigate(mfgPath.path)}
              >
                <div className="path-card-top">
                  <div className="path-icon" aria-hidden="true">
                    <mfgPath.icon size={20} />
                  </div>
                  <span className="path-tag">{mfgPath.tag}</span>
                </div>
                <h3>{mfgPath.title}</h3>
                <p>{mfgPath.description}</p>
                <div className="pipeline-steps-preview" aria-hidden="true">
                  {['01', '02', '03', '04', '05', '06'].map((step) => (
                    <span key={step} className="pipeline-step-dot">
                      {step}
                    </span>
                  ))}
                </div>
                <span className="path-action">
                  {t.learnMore} <span aria-hidden="true">→</span>
                </span>
              </button>
            )}

            <div className="bento-card bento-workbench bento-span-7">
              <div className="workbench-header">
                <div>
                  <span className="workbench-kicker">SANDBOX &amp; ATLAS</span>
                  <h3>{isZh ? '互動模擬器與產業圖譜' : 'Simulators & Industry Atlas'}</h3>
                </div>
                <button
                  type="button"
                  className="timeline-chip-btn"
                  onClick={() => navigate('/timeline')}
                >
                  1947–2026 {isZh ? '演進軸' : 'Timeline'} →
                </button>
              </div>
              <div className="quick-labs-grid">
                {quickLabs.map((lab) => {
                  const Icon = lab.icon;
                  return (
                    <button
                      type="button"
                      key={lab.path}
                      className="quick-lab-tile"
                      onClick={() => navigate(lab.path)}
                    >
                      <div className="quick-lab-top">
                        <span className="quick-lab-icon" aria-hidden="true">
                          <Icon size={16} />
                        </span>
                        <span className="quick-lab-code">{lab.code}</span>
                      </div>
                      <strong>{lab.title}</strong>
                      <span>{lab.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="topics-section">
        <div className="section-container">
          <div className="section-header">
            <span className="section-eyebrow">EDITORIAL PICKS</span>
            <h2>{t.featuredTopics}</h2>
            <p>{t.featuredTopicsSub}</p>
          </div>
          <div className="topics-bento">
            {featuredTopics.map((topic, index) => (
              <article
                key={topic.path}
                className={`topic-card ${index === 0 ? 'topic-card-lead' : ''}`}
              >
                <div className="topic-meta">
                  <span className="topic-category">{topic.category}</span>
                  <span className="topic-time">{topic.readTime}</span>
                </div>
                <h3>{topic.title}</h3>
                <p>{topic.summary}</p>
                {index === 0 && (
                  <div className="topic-silicon-facts" aria-hidden="true">
                    <div className="silicon-fact-pill">
                      <IconLightbulb size={15} />
                      <span>14 Si · 4 Valence Electrons</span>
                    </div>
                    <div className="silicon-fact-pill">
                      <span>0 ↔ 1 Controllable State</span>
                    </div>
                  </div>
                )}
                <button
                  type="button"
                  className="topic-link-btn"
                  onClick={() => navigate(topic.path)}
                >
                  {t.readTopic} <span aria-hidden="true">→</span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="section-container cta-container">
          <div className="cta-panel">
            <div className="cta-copy">
              <span className="section-eyebrow">GET STARTED</span>
              <h2>{t.readyPrompt}</h2>
            </div>
            <div className="cta-actions">
              <button type="button" className="btn-primary" onClick={() => navigate('/learn')}>
                {t.startLearningNow}
              </button>
              <button type="button" className="btn-secondary" onClick={() => navigate('/glossary')}>
                {t.navGlossary}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
