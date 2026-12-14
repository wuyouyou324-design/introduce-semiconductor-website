import type { Language } from '../../data/translations';
import { lessonDiagrams } from './diagrams';
import styles from './LessonDiagram.module.css';

interface LessonDiagramProps {
  articleId: string;
  language: Language;
}

export function LessonDiagram({ articleId, language }: LessonDiagramProps) {
  const zh = language === 'zh';
  const diagram = lessonDiagrams[articleId];

  if (!diagram) {
    return null;
  }

  return (
    <figure className={styles.diagramCard}>
      <div className={styles.diagramHeader}>
        <span className={styles.diagramEyebrow}>{zh ? diagram.labelZh : diagram.labelEn}</span>
      </div>
      <div className={styles.diagramStage}>
        <svg
          viewBox="0 0 560 190"
          role="img"
          aria-label={zh ? diagram.ariaLabelZh : diagram.ariaLabelEn}
        >
          {diagram.render(zh)}
        </svg>
      </div>
      <figcaption className={styles.diagramCaption}>
        {zh ? diagram.captionZh : diagram.captionEn}
      </figcaption>
    </figure>
  );
}
