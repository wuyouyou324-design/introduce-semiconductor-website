import type { ReactNode } from 'react';

export interface LessonDiagramDefinition {
  labelZh: string;
  labelEn: string;
  captionZh: string;
  captionEn: string;
  ariaLabelZh: string;
  ariaLabelEn: string;
  render: (zh: boolean) => ReactNode;
}
