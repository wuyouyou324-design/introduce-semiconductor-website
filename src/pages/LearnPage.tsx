import { useState } from 'react';
import { useRouter } from '../app/useRouter';
import { useLanguage } from '../app/useLanguage';
import { learningStages, type RoadmapStep } from '../data/learningCurriculum';
import { useLearningProgress } from '../features/learning/useLearningProgress';
import {
  IconBookOpen,
  IconFactory,
  IconSliders,
  IconTrendingUp,
  IconZap,
} from '../components/ui/Icons';
import './ContentPages.css';
import styles from './LearnPage.module.css';

type StageFilter = 'all' | 'stage-1' | 'stage-2' | 'stage-3';

function StepKindIcon({ kind }: { kind: RoadmapStep['kind'] }) {
  switch (kind) {
    case 'lesson':
      return <IconBookOpen size={15} />;
    case 'lab':
      return <IconSliders size={15} />;
    case 'process':
      return <IconFactory size={15} />;
    case 'atlas':
      return <IconTrendingUp size={15} />;
  }
}

export function LearnPage() {
  const { navigate } = useRouter();
  const { t, language } = useLanguage();
  const zh = language === 'zh';
  const [stageFilter, setStageFilter] = useState<StageFilter>('all');

  const {
    completedCount,
    totalCount,
    percent,
    isCompleted,
    toggleCompleted,
    setLastStep,
    resetProgress,
    resumeStep,
  } = useLearningProgress();

  const handleOpenStep = (step: RoadmapStep) => {
    setLastStep(step.id);
    navigate(step.route);
  };

  const visibleStages =
    stageFilter === 'all'
      ? learningStages
      : learningStages.filter((stage) => stage.id === stageFilter);

  const resumeContent = resumeStep[language];

  return (
    <div className="content-page">
      <section className="content-hero">
        <span className="eyebrow">{t.learnEyebrow}</span>
        <h1>{t.learnTitle}</h1>
        <p>{t.learnDesc}</p>
      </section>

      <div className="content-container">
        {/* Progress Dashboard */}
        <section className={styles.progressDashboard} aria-label={zh ? '學習進度總覽' : 'Learning Progress Overview'}>
          <div className={styles.progressTop}>
            <div>
              <span className={styles.progressEyebrow}>
                {zh ? 'ROADMAP PROGRESS · 學習進度追蹤' : 'ROADMAP PROGRESS'}
              </span>
              <h2 className={styles.progressHeadline}>
                {completedCount === 0
                  ? zh
                    ? '準備開始你的半導體三階段探索'
                    : 'Ready to begin your 3-stage semiconductor journey'
                  : completedCount === totalCount
                    ? zh
                      ? '恭喜！已完成全部三階段半導體學習路線'
                      : 'Congratulations! All 3 stages completed'
                    : zh
                      ? `已完成 ${completedCount} / ${totalCount} 個學習單元`
                      : `${completedCount} of ${totalCount} modules completed`}
              </h2>
            </div>
            <div className={styles.progressActions}>
              <button
                type="button"
                className={styles.resumeBtn}
                onClick={() => handleOpenStep(resumeStep)}
              >
                <IconZap size={16} aria-hidden="true" />
                <span>
                  {completedCount === 0
                    ? zh
                      ? '開始第 01 課'
                      : 'Start Lesson 01'
                    : completedCount === totalCount
                      ? zh
                        ? '重溫第 01 課'
                        : 'Review Lesson 01'
                      : zh
                        ? `繼續：${resumeContent.title}`
                        : `Continue: ${resumeContent.title}`}
                </span>
              </button>
              {completedCount > 0 && (
                <button
                  type="button"
                  className={styles.resetBtn}
                  onClick={resetProgress}
                >
                  {zh ? '重設進度' : 'Reset'}
                </button>
              )}
            </div>
          </div>

          <div className={styles.progressBarRow}>
            <div
              className={styles.progressTrack}
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={zh ? '整體學習完成百分比' : 'Overall learning completion percentage'}
            >
              <div className={styles.progressFill} style={{ width: `${percent}%` }} />
            </div>
            <span className={styles.progressPercent}>{percent}%</span>
          </div>
        </section>

        {/* Stage Filter Tabs */}
        <div className={styles.stageFilterBar} role="tablist" aria-label={zh ? '學習階段篩選' : 'Filter by learning stage'}>
          <button
            type="button"
            role="tab"
            aria-selected={stageFilter === 'all'}
            className={`${styles.filterTab} ${stageFilter === 'all' ? styles.filterTabActive : ''}`}
            onClick={() => setStageFilter('all')}
          >
            {zh ? `全部三階段 (${totalCount})` : `All 3 Stages (${totalCount})`}
          </button>
          {learningStages.map((stage) => {
            const stageDone = stage.steps.filter((s) => isCompleted(s.id)).length;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={stageFilter === stage.id}
                className={`${styles.filterTab} ${stageFilter === stage.id ? styles.filterTabActive : ''}`}
                onClick={() => setStageFilter(stage.id)}
              >
                <span>{stage.number}</span>
                <span className={styles.filterCount}>
                  {stageDone}/{stage.steps.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3-Stage Roadmap */}
        <div className={styles.stagesWrapper}>
          {visibleStages.map((stage) => {
            const stageInfo = stage[language];
            const stageDoneCount = stage.steps.filter((s) => isCompleted(s.id)).length;

            return (
              <section key={stage.id} className={styles.stageSection} aria-labelledby={`stage-heading-${stage.id}`}>
                <header className={styles.stageHeader}>
                  <div className={styles.stageHeaderCopy}>
                    <span className={styles.stageNumber}>{stage.number}</span>
                    <h2 id={`stage-heading-${stage.id}`}>{stageInfo.title}</h2>
                    <p className={styles.stageSubtitle}>{stageInfo.subtitle}</p>
                    <p className={styles.stageGoal}>
                      <strong>{zh ? '學習目標：' : 'Goal: '}</strong>
                      {stageInfo.goal}
                    </p>
                  </div>
                  <div className={styles.stageStatPill}>
                    <span>
                      {stageDoneCount} / {stage.steps.length} {zh ? '完成' : 'Done'}
                    </span>
                  </div>
                </header>

                <ol className={styles.pathwayList}>
                  {stage.steps.map((step, stepIndex) => {
                    const content = step[language];
                    const done = isCompleted(step.id);
                    const isLast = stepIndex === stage.steps.length - 1;

                    return (
                      <li
                        key={step.id}
                        id={step.anchorId}
                        className={`${styles.pathwayItem} ${done ? styles.pathwayItemDone : ''}`}
                      >
                        <div className={styles.railColumn} aria-hidden="true">
                          <span className={`${styles.nodeBadge} ${done ? styles.nodeBadgeDone : ''}`}>
                            {done ? '✓' : step.code}
                          </span>
                          {!isLast && <span className={styles.railLine} />}
                        </div>

                        <div className={`${styles.nodeCard} ${step.kind !== 'lesson' ? styles.nodeCardLab : ''}`}>
                          <button
                            type="button"
                            className={styles.nodeMainBtn}
                            onClick={() => handleOpenStep(step)}
                          >
                            <div className={styles.nodeMeta}>
                              <span className={`${styles.kindBadge} ${styles[`kind_${step.kind}`]}`}>
                                <StepKindIcon kind={step.kind} />
                                {content.badge}
                              </span>
                              <span className={styles.durationText}>{content.duration}</span>
                              {content.labHint && (
                                <span className={styles.labHintTag}>{content.labHint}</span>
                              )}
                            </div>
                            <h3>{content.title}</h3>
                            <p>{content.description}</p>
                            <span className={styles.nodeActionText}>
                              {content.actionLabel} <span aria-hidden="true">→</span>
                            </span>
                          </button>

                          <div className={styles.nodeSideControls}>
                            <button
                              type="button"
                              aria-pressed={done}
                              className={`${styles.completeBtn} ${done ? styles.completeBtnActive : ''}`}
                              onClick={() => toggleCompleted(step.id)}
                            >
                              <span aria-hidden="true">{done ? '✓' : '○'}</span>
                              <span>{done ? (zh ? '已完成' : 'Completed') : zh ? '標記完成' : 'Mark Done'}</span>
                            </button>
                            {step.relatedLabRoute && (
                              <button
                                type="button"
                                className={styles.quickLabBtn}
                                onClick={() => navigate(step.relatedLabRoute!)}
                              >
                                {zh ? '直接做實驗 ↗' : 'Open Lab ↗'}
                              </button>
                            )}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </section>
            );
          })}
        </div>

        <button type="button" className="back-link" onClick={() => navigate('/')}>
          {t.backHome}
        </button>
      </div>
    </div>
  );
}
