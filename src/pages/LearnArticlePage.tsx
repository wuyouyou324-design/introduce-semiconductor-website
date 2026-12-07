import { useEffect, useState, type ReactNode } from 'react';
import { useRouter } from '../app/useRouter';
import { useLanguage } from '../app/useLanguage';
import { getArticleById, learnArticles } from '../data/learnArticles';
import { learningStages } from '../data/learningCurriculum';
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
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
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
              {content.paragraphs.map((p, idx) => (
                <p key={idx} className="article-body__paragraph">
                  {renderInlineMarkdown(p)}
                </p>
              ))}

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

            {/* Related Lab CTA */}
            <section className={styles.labCtaCard} aria-label={content.relatedLab.title}>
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
              ) : (
                <button
                  type="button"
                  className={`${styles.pagerCard} ${styles.pagerCardNext}`}
                  onClick={() => navigate('/lab/transistor')}
                >
                  <span className={styles.pagerLabel}>{zh ? '下一站實作 →' : 'Next Hands-On Lab →'}</span>
                  <strong>
                    {zh ? '進入 MOSFET 與 CMOS 模擬器' : 'Open Transistor & CMOS Lab'}
                  </strong>
                </button>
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
