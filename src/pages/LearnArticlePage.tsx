import { useEffect, useState, type ReactNode } from 'react';
import { useRouter } from '../app/useRouter';
import { useLanguage } from '../app/useLanguage';
import { getArticleById, learnArticles } from '../data/learnArticles';
import { allRoadmapSteps, learningStages } from '../data/learningCurriculum';
import { useLearningProgress } from '../features/learning/useLearningProgress';
import { LessonDiagram } from '../features/learning/LessonDiagram';
import { ArticleQuiz } from '../features/learning/ArticleQuiz';
import { IconLightbulb, IconSliders } from '../components/ui/Icons';
import './ContentPages.css';
import styles from './LearnArticlePage.module.css';

interface LearnArticlePageProps {
  articleId: string;
}

function renderInlineMarkdown(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={index} className={styles.inlineCode}>
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

export function LearnArticlePage({ articleId }: LearnArticlePageProps) {
  const { navigate } = useRouter();
  const { language, t } = useLanguage();
  const zh = language === 'zh';
  const article = getArticleById(articleId);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const {
    completedCount,
    totalCount,
    percent,
    isCompleted,
    toggleCompleted,
    setLastStep,
    recordQuizAnswer,
    quizAttempts,
  } = useLearningProgress();

  useEffect(() => {
    if (article) {
      setLastStep(article.id);
    }
  }, [article, setLastStep]);

  if (!article) {
    return (
      <div className="content-page">
        <div className="content-container not-found-content">
          <h2>{t.articleNotFound}</h2>
          <button type="button" className="back-link" onClick={() => navigate('/learn')}>
            {t.backToLearningList}
          </button>
        </div>
      </div>
    );
  }

  const content = article[language];
  const currentIndex = learnArticles.findIndex((item) => item.id === article.id);
  const prevArticle = currentIndex > 0 ? learnArticles[currentIndex - 1] : undefined;
  const nextArticle =
    currentIndex >= 0 && currentIndex < learnArticles.length - 1
      ? learnArticles[currentIndex + 1]
      : undefined;

  const currentRoadmapIndex = allRoadmapSteps.findIndex((step) => step.id === article.id);
  const nextRoadmapStep =
    currentRoadmapIndex >= 0 && currentRoadmapIndex < allRoadmapSteps.length - 1
      ? allRoadmapSteps[currentRoadmapIndex + 1]
      : undefined;

  const done = isCompleted(article.id);
  const attempt = quizAttempts[article.id];

  const relatedGlossaryTerms = article.relatedGlossaryIds
    .map((id) => t.glossaryTerms.find(([termId]) => termId === id))
    .filter((entry): entry is [string, string, string, string] => Boolean(entry));

  return (
    <div className="content-page">
      <section className="content-hero">
        <span className="eyebrow">{content.eyebrow}</span>
        <h1>{content.title}</h1>
        <p>{content.summary}</p>
        <div className={styles.heroMetaRow}>
          <span className={styles.heroMetaPill}>{content.readTime}</span>
          <span className={styles.heroMetaPill}>{content.level}</span>
          <button
            type="button"
            aria-pressed={done}
            className={`${styles.heroCompleteBtn} ${done ? styles.heroCompleteBtnDone : ''}`}
            onClick={() => toggleCompleted(article.id)}
          >
            <span aria-hidden="true">{done ? '✓' : '○'}</span>
            <span>{done ? (zh ? '已完成本課' : 'Completed') : zh ? '標記本課完成' : 'Mark Lesson Done'}</span>
          </button>
        </div>
      </section>

      <div className="content-container">
        <div className={styles.articleLayout}>
          {/* Left Sticky Curriculum Sidebar */}
          <aside className={styles.articleSidebar} aria-label={zh ? '學習路徑章節目錄' : 'Curriculum Navigation'}>
            <div className={styles.sidebarCard}>
              <div className={styles.sidebarProgressHead}>
                <span className={styles.sidebarEyebrow}>{zh ? '學習進度' : 'PROGRESS'}</span>
                <span className={styles.sidebarProgressValue}>
                  {completedCount}/{totalCount} ({percent}%)
                </span>
              </div>
              <div className={styles.sidebarProgressTrack} aria-hidden="true">
                <div className={styles.sidebarProgressFill} style={{ width: `${percent}%` }} />
              </div>

              <button
                type="button"
                className={styles.sidebarMobileToggle}
                aria-expanded={mobileTocOpen}
                onClick={() => setMobileTocOpen((open) => !open)}
              >
                <span>{zh ? '課程章節目錄' : 'Lesson Directory'}</span>
                <span className={styles.sidebarToggleIcon} aria-hidden="true">
                  {mobileTocOpen ? '▴' : '▾'}
                </span>
              </button>

              <div
                className={`${styles.sidebarCollapsible} ${mobileTocOpen ? styles.sidebarCollapsibleOpen : ''}`}
              >
                <nav className={styles.sidebarNav}>
                  {learningStages.map((stage) => (
                    <div key={stage.id} className={styles.sidebarStageGroup}>
                      <div className={styles.sidebarStageLabel}>
                        <span>{stage.number}</span>
                        <span>{stage[language].title}</span>
                      </div>
                      <ul className={styles.sidebarStepList}>
                        {stage.steps.map((step) => {
                          const isCurrent = step.id === article.id;
                          const stepDone = isCompleted(step.id);
                          return (
                            <li key={step.id}>
                              <button
                                type="button"
                                aria-current={isCurrent ? 'page' : undefined}
                                className={`${styles.sidebarStepBtn} ${isCurrent ? styles.sidebarStepCurrent : ''}`}
                                onClick={() => {
                                  navigate(step.route);
                                  setMobileTocOpen(false);
                                }}
                              >
                                <span className={`${styles.sidebarDot} ${stepDone ? styles.sidebarDotDone : ''}`}>
                                  {stepDone ? '✓' : step.code}
                                </span>
                                <span className={styles.sidebarStepTitle}>{step[language].title}</span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </nav>

                <button
                  type="button"
                  className={styles.sidebarRoadmapBtn}
                  onClick={() => {
                    navigate('/learn');
                    setMobileTocOpen(false);
                  }}
                >
                  {zh ? '查看完整三階段路線圖' : 'View Full 3-Stage Roadmap'}
                </button>
              </div>
            </div>
          </aside>

          {/* Right Main Reading Column */}
          <main className={styles.articleMain}>
            <LessonDiagram articleId={article.id} language={language} />

            <article className={styles.articleBody}>
              {/* In-page Section Quick Jump */}
              <nav className={styles.sectionNav} aria-label={zh ? '本課段落導覽' : 'Lesson Sections'}>
                <span className={styles.sectionNavLabel}>{zh ? '本課架構：' : 'In This Lesson:'}</span>
                <div className={styles.sectionNavChips}>
                  {content.sections.map((section) => (
                    <a key={section.id} href={`#${section.id}`} className={styles.sectionNavChip}>
                      {section.heading}
                    </a>
                  ))}
                  <a href="#lesson-comparison" className={styles.sectionNavChip}>
                    {zh ? '對照比較表' : 'Comparison Table'}
                  </a>
                  <a href="#lesson-misconceptions" className={styles.sectionNavChip}>
                    {zh ? '常見迷思破解' : 'Mythbusters'}
                  </a>
                </div>
              </nav>

              {/* Structured Sections */}
              <div className={styles.sectionsStack}>
                {content.sections.map((section) => (
                  <section key={section.id} id={section.id} className={styles.lessonSection}>
                    <h2 className={styles.sectionHeading}>{section.heading}</h2>
                    {section.paragraphs.map((p, pIdx) => (
                      <div key={pIdx} className={styles.paragraphBlock}>
                        {p.split('\n').map((line, lineIdx) => (
                          <p key={lineIdx} className="article-body__paragraph">
                            {renderInlineMarkdown(line)}
                          </p>
                        ))}
                      </div>
                    ))}

                    {section.formula && (
                      <div className={styles.formulaBox}>
                        <span className={styles.formulaEyebrow}>
                          {zh ? 'CORE EQUATION · 核心公式' : 'CORE EQUATION'}
                        </span>
                        <code className={styles.formulaExpression}>{section.formula.expression}</code>
                        <p className={styles.formulaNote}>{section.formula.note}</p>
                      </div>
                    )}

                    {section.callout && (
                      <aside
                        className={`${styles.calloutBox} ${styles[`callout_${section.callout.type}`]}`}
                      >
                        <strong className={styles.calloutTitle}>{section.callout.title}</strong>
                        <p className={styles.calloutBody}>{renderInlineMarkdown(section.callout.body)}</p>
                      </aside>
                    )}
                  </section>
                ))}
              </div>

              {/* Comparison Table */}
              <section id="lesson-comparison" className={styles.tableSection}>
                <h2 className={styles.sectionHeading}>{content.comparisonTable.title}</h2>
                <div className={styles.tableScroll}>
                  <table className={styles.comparisonTable}>
                    <thead>
                      <tr>
                        {content.comparisonTable.headers.map((header) => (
                          <th key={header} scope="col">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {content.comparisonTable.rows.map((row, rowIdx) => (
                        <tr key={rowIdx}>
                          {row.map((cell, cellIdx) => (
                            <td key={cellIdx}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Common Misconceptions */}
              <section id="lesson-misconceptions" className={styles.misconceptionSection}>
                <h2 className={styles.sectionHeading}>
                  {zh ? '常見迷思破解' : 'Common Misconceptions'}
                </h2>
                <div className={styles.misconceptionGrid}>
                  {content.misconceptions.map((item, idx) => (
                    <div key={idx} className={styles.misconceptionCard}>
                      <p className={styles.mythLine}>{item.myth}</p>
                      <p className={styles.realityLine}>
                        <strong>{zh ? '真相：' : 'Reality: '}</strong>
                        {item.reality}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <div className={styles.keyPointsBox}>
                <h3>
                  <IconLightbulb size={17} aria-hidden="true" />
                  <span>{zh ? '本課三個核心重點' : '3 Key Takeaways'}</span>
                </h3>
                <ul>
                  {content.keyPoints.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>

              {relatedGlossaryTerms.length > 0 && (
                <div className={styles.glossaryRow}>
                  <span className={styles.glossaryLabel}>{zh ? '關鍵詞彙：' : 'Glossary:'}</span>
                  {relatedGlossaryTerms.map(([termId, termZh, termEn]) => (
                    <button
                      key={termId}
                      type="button"
                      className={styles.glossaryChip}
                      onClick={() => navigate(`/glossary#${termId}`)}
                    >
                      {zh ? termZh : termEn} ↗
                    </button>
                  ))}
                </div>
              )}
            </article>

            <section className="explain-panel">
              <div>
                <span className="eyebrow">{t.coreConceptAnalysis}</span>
                <h2>{content.conceptTitle}</h2>
                <p>{content.conceptDesc}</p>
              </div>
            </section>

            {/* Related Lab CTA + Guided Tasks */}
            <section className={styles.labCtaCard} aria-label={content.relatedLab.title}>
              <div className={styles.labCtaTop}>
                <div className={styles.labCtaCopy}>
                  <span className={styles.labCtaBadge}>
                    <IconSliders size={14} aria-hidden="true" />
                    {content.relatedLab.badge}
                  </span>
                  <h2>{content.relatedLab.title}</h2>
                  <p>{content.relatedLab.description}</p>
                </div>
                <button
                  type="button"
                  className={styles.labCtaBtn}
                  onClick={() => navigate(content.relatedLab.path)}
                >
                  {content.relatedLab.ctaLabel} <span aria-hidden="true">→</span>
                </button>
              </div>
              {content.relatedLab.tasks.length > 0 && (
                <ol className={styles.labTaskList}>
                  {content.relatedLab.tasks.map((task, idx) => (
                    <li key={idx}>{task}</li>
                  ))}
                </ol>
              )}
            </section>

            {/* End-of-Article Micro-Quiz */}
            <ArticleQuiz
              key={article.id}
              questions={content.quiz}
              language={language}
              initialSelected={attempt?.selected}
              isCompleted={done}
              onAnswer={(qIdx, optIdx, passedAll) =>
                recordQuizAnswer(article.id, qIdx, optIdx, passedAll)
              }
            />

            {/* Previous / Next Lesson Navigation */}
            <nav className={styles.lessonPager} aria-label={zh ? '章節切換' : 'Lesson navigation'}>
              {prevArticle ? (
                <button
                  type="button"
                  className={styles.pagerCard}
                  onClick={() => navigate(`/learn/${prevArticle.id}`)}
                >
                  <span className={styles.pagerLabel}>{zh ? '← 上一課' : '← Previous Lesson'}</span>
                  <strong>
                    {prevArticle.number} · {prevArticle[language].title}
                  </strong>
                </button>
              ) : (
                <div className={styles.pagerSpacer} />
              )}

              {nextArticle ? (
                <button
                  type="button"
                  className={`${styles.pagerCard} ${styles.pagerCardNext}`}
                  onClick={() => navigate(`/learn/${nextArticle.id}`)}
                >
                  <span className={styles.pagerLabel}>{zh ? '下一課 →' : 'Next Lesson →'}</span>
                  <strong>
                    {nextArticle.number} · {nextArticle[language].title}
                  </strong>
                </button>
              ) : nextRoadmapStep ? (
                <button
                  type="button"
                  className={`${styles.pagerCard} ${styles.pagerCardNext}`}
                  onClick={() => navigate(nextRoadmapStep.route)}
                >
                  <span className={styles.pagerLabel}>{zh ? '下一站實作 →' : 'Next Hands-On Step →'}</span>
                  <strong>{nextRoadmapStep[language].title}</strong>
                </button>
              ) : (
                <div className={styles.pagerSpacer} />
              )}
            </nav>

            <div className="article-actions">
              <button type="button" className="back-link" onClick={() => navigate('/learn')}>
                {t.backToLearningList}
              </button>
              <button type="button" className="back-link" onClick={() => navigate('/')}>
                {t.backHome}
              </button>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
