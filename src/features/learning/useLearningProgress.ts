import { useCallback, useEffect, useState } from 'react';
import { allRoadmapSteps } from '../../data/learningCurriculum';

const STORAGE_KEY = 'semiconductor-learning-progress-v1';
const PROGRESS_EVENT = 'semiconductor-learning-progress-changed';

export interface QuizAttemptState {
  selected: Record<number, number>;
  passed: boolean;
}

export interface LearningProgressData {
  completedIds: string[];
  lastStepId: string | null;
  quizAttempts: Record<string, QuizAttemptState>;
}

const DEFAULT_PROGRESS: LearningProgressData = {
  completedIds: [],
  lastStepId: null,
  quizAttempts: {},
};

const VALID_STEP_IDS = new Set(allRoadmapSteps.map((step) => step.id));

function readProgress(): LearningProgressData {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<LearningProgressData>;
    const completedIds = Array.isArray(parsed.completedIds)
      ? parsed.completedIds.filter((id): id is string => typeof id === 'string' && VALID_STEP_IDS.has(id))
      : [];
    const lastStepId =
      typeof parsed.lastStepId === 'string' && VALID_STEP_IDS.has(parsed.lastStepId)
        ? parsed.lastStepId
        : null;
    const quizAttempts =
      parsed.quizAttempts && typeof parsed.quizAttempts === 'object'
        ? parsed.quizAttempts
        : {};
    return {
      completedIds: Array.from(new Set(completedIds)),
      lastStepId,
      quizAttempts,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function writeProgress(next: LearningProgressData): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(PROGRESS_EVENT));
  } catch {
    // Ignore storage quota or private-browsing failures safely
  }
}

export function useLearningProgress() {
  const [progress, setProgress] = useState<LearningProgressData>(readProgress);

  useEffect(() => {
    const sync = () => setProgress(readProgress());
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const updateProgress = useCallback(
    (updater: (prev: LearningProgressData) => LearningProgressData) => {
      setProgress((prev) => {
        const next = updater(prev);
        writeProgress(next);
        return next;
      });
    },
    []
  );

  const markCompleted = useCallback(
    (stepId: string) => {
      if (!VALID_STEP_IDS.has(stepId)) return;
      updateProgress((prev) => {
        if (prev.completedIds.includes(stepId)) return prev;
        return {
          ...prev,
          completedIds: [...prev.completedIds, stepId],
        };
      });
    },
    [updateProgress]
  );

  const toggleCompleted = useCallback(
    (stepId: string) => {
      if (!VALID_STEP_IDS.has(stepId)) return;
      updateProgress((prev) => {
        const exists = prev.completedIds.includes(stepId);
        return {
          ...prev,
          completedIds: exists
            ? prev.completedIds.filter((id) => id !== stepId)
            : [...prev.completedIds, stepId],
        };
      });
    },
    [updateProgress]
  );

  const setLastStep = useCallback(
    (stepId: string) => {
      if (!VALID_STEP_IDS.has(stepId)) return;
      updateProgress((prev) => {
        if (prev.lastStepId === stepId) return prev;
        return {
          ...prev,
          lastStepId: stepId,
        };
      });
    },
    [updateProgress]
  );

  const recordQuizAnswer = useCallback(
    (articleId: string, questionIndex: number, optionIndex: number, passedAll: boolean) => {
      updateProgress((prev) => {
        const currentAttempt = prev.quizAttempts[articleId] ?? { selected: {}, passed: false };
        const nextAttempt: QuizAttemptState = {
          selected: { ...currentAttempt.selected, [questionIndex]: optionIndex },
          passed: currentAttempt.passed || passedAll,
        };
        const nextCompletedIds =
          passedAll && VALID_STEP_IDS.has(articleId) && !prev.completedIds.includes(articleId)
            ? [...prev.completedIds, articleId]
            : prev.completedIds;
        return {
          ...prev,
          completedIds: nextCompletedIds,
          quizAttempts: {
            ...prev.quizAttempts,
            [articleId]: nextAttempt,
          },
        };
      });
    },
    [updateProgress]
  );

  const resetProgress = useCallback(() => {
    updateProgress(() => DEFAULT_PROGRESS);
  }, [updateProgress]);

  const totalCount = allRoadmapSteps.length;
  const completedCount = progress.completedIds.length;
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const isCompleted = useCallback(
    (stepId: string) => progress.completedIds.includes(stepId),
    [progress.completedIds]
  );

  const nextRecommendedStep =
    allRoadmapSteps.find((step) => !progress.completedIds.includes(step.id)) ?? allRoadmapSteps[0];

  const resumeStep =
    (progress.lastStepId &&
      !progress.completedIds.includes(progress.lastStepId) &&
      allRoadmapSteps.find((step) => step.id === progress.lastStepId)) ||
    nextRecommendedStep;

  return {
    completedIds: progress.completedIds,
    lastStepId: progress.lastStepId,
    quizAttempts: progress.quizAttempts,
    completedCount,
    totalCount,
    percent,
    isCompleted,
    markCompleted,
    toggleCompleted,
    setLastStep,
    recordQuizAnswer,
    resetProgress,
    resumeStep,
  };
}
