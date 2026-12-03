import { useState } from 'react';
import type { QuizQuestion } from '../../data/learnArticles';
import type { Language } from '../../data/translations';
import styles from './ArticleQuiz.module.css';

interface ArticleQuizProps {
  questions: QuizQuestion[];
  language: Language;
  initialSelected?: Record<number, number>;
  isCompleted: boolean;
  onAnswer: (questionIndex: number, optionIndex: number, allCorrect: boolean) => void;
}

export function ArticleQuiz({
  questions,
  language,
  initialSelected,
  isCompleted,
  onAnswer,
}: ArticleQuizProps) {
  const zh = language === 'zh';
  const [selected, setSelected] = useState<Record<number, number>>(() => initialSelected ?? {});

  const correctCount = questions.reduce((count, q, idx) => {
    return selected[idx] === q.correctIndex ? count + 1 : count;
  }, 0);

  const allCorrect = questions.length > 0 && correctCount === questions.length;

  const handleSelect = (qIdx: number, optIdx: number) => {
    const nextSelected = { ...selected, [qIdx]: optIdx };
    setSelected(nextSelected);
    const nextAllCorrect = questions.every((q, idx) => nextSelected[idx] === q.correctIndex);
    onAnswer(qIdx, optIdx, nextAllCorrect);
  };

  return (
    <section className={styles.quizSection} aria-labelledby="article-quiz-heading">
      <div className={styles.quizHeader}>
        <div>
          <span className={styles.quizEyebrow}>{zh ? 'QUICK CHECK · 文末小測驗' : 'QUICK CHECK · CONCEPT QUIZ'}</span>
          <h2 id="article-quiz-heading">{zh ? '觀念檢核：確認你真的看懂了' : 'Quick Check: Test Your Understanding'}</h2>
        </div>
        <span className={`${styles.scorePill} ${allCorrect ? styles.scorePillDone : ''}`}>
          {correctCount} / {questions.length} {zh ? '答對' : 'Correct'}
        </span>
      </div>

      <div className={styles.questionList}>
        {questions.map((q, qIdx) => {
          const chosen = selected[qIdx];
          const hasChosen = chosen !== undefined;
          const isRight = hasChosen && chosen === q.correctIndex;

          return (
            <div key={qIdx} className={styles.questionCard}>
              <p className={styles.questionTitle}>
                <span className={styles.qIndex}>Q{qIdx + 1}</span>
                {q.question}
              </p>
              <div className={styles.optionsGrid} role="radiogroup" aria-label={q.question}>
                {q.options.map((opt, optIdx) => {
                  const active = chosen === optIdx;
                  const optionCorrect = active && optIdx === q.correctIndex;
                  const optionWrong = active && optIdx !== q.correctIndex;

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={`${styles.optionBtn} ${optionCorrect ? styles.optionCorrect : ''} ${optionWrong ? styles.optionWrong : ''}`}
                      onClick={() => handleSelect(qIdx, optIdx)}
                    >
                      <span className={styles.optionLetter}>{String.fromCharCode(65 + optIdx)}</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
              {hasChosen && (
                <div className={`${styles.feedbackBox} ${isRight ? styles.feedbackCorrect : styles.feedbackWrong}`}>
                  <strong>{isRight ? (zh ? '答對了！' : 'Correct!') : (zh ? '再想一下：' : 'Not quite:')}</strong>{' '}
                  {isRight
                    ? q.explanation
                    : zh
                      ? '可以重新檢視上方重點整理再選一次。'
                      : 'Review the key points above and try another option.'}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {(allCorrect || isCompleted) && (
        <div className={styles.completionBanner} role="status">
          <span aria-hidden="true">✓</span>
          <span>
            {allCorrect
              ? zh
                ? '本課觀念檢核全數通過，已自動儲存至學習進度！'
                : 'All quiz questions passed — lesson automatically saved to your progress!'
              : zh
                ? '本課已標記為完成，你仍可隨時重溫小測驗。'
                : 'This lesson is marked complete. Feel free to review the quiz anytime.'}
          </span>
        </div>
      )}
    </section>
  );
}
