import { lesson01Diagram } from './lesson01';
import { lesson02Diagram } from './lesson02';
import { lesson03Diagram } from './lesson03';
import { lesson04Diagram } from './lesson04';
import { lesson05Diagram } from './lesson05';
import { lesson06Diagram } from './lesson06';
import { lesson07Diagram } from './lesson07';
import { lesson08Diagram } from './lesson08';
import { lesson09Diagram } from './lesson09';
import { lesson10Diagram } from './lesson10';
import type { LessonDiagramDefinition } from './types';

export const lessonDiagrams: Record<string, LessonDiagramDefinition> = {
  '01': lesson01Diagram,
  '02': lesson02Diagram,
  '03': lesson03Diagram,
  '04': lesson04Diagram,
  '05': lesson05Diagram,
  '06': lesson06Diagram,
  '07': lesson07Diagram,
  '08': lesson08Diagram,
  '09': lesson09Diagram,
  '10': lesson10Diagram,
};
