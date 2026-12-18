import { learningStages } from '../../data/learningCurriculum';
import { type Language, translations } from '../../data/translations';

export type SearchCategory = 'course' | 'lab' | 'term';

const labAliases: Record<string, string[]> = {
  '/lab/logic-gates': ['邏輯閘實驗室', 'Logic Gates Lab', '加法器'],
  '/lab/wafer-yield': ['晶圓良率計算機', 'Wafer Yield Calculator', '晶粒成本'],
  '/lab/transistor': ['電晶體與 CMOS 模擬器', 'MOSFET CMOS Simulator'],
  '/lab/band-gap': ['能帶結構模擬器', 'Band Gap Simulator'],
};

export interface SearchItem {
  id: string;
  category: SearchCategory;
  title: string;
  description: string;
  path: string;
  searchText: string;
}

export function buildSearchIndex(language: Language): SearchItem[] {
  const steps = learningStages.flatMap((stage) => stage.steps);
  const courses = steps
    .filter((step) => step.kind === 'lesson')
    .map((step) => ({
      id: step.id,
      category: 'course' as const,
      title: step[language].title,
      description: step[language].description,
      path: step.route,
      searchText: [
        step.zh.title,
        step.zh.description,
        step.en.title,
        step.en.description,
        step.id,
      ].join(' '),
    }));
  const labs = steps
    .filter((step) => step.kind === 'lab')
    .map((step) => ({
      id: step.id,
      category: 'lab' as const,
      title: step[language].title,
      description: step[language].description,
      path: step.route,
      searchText: [
        step.zh.title,
        step.zh.description,
        step.en.title,
        step.en.description,
        step.id,
        ...(labAliases[step.route] ?? []),
      ].join(' '),
    }));
  const terms = translations[language].glossaryTerms.map(([id, title, alias, description]) => ({
    id,
    category: 'term' as const,
    title,
    description,
    path: `/glossary#${id}`,
    searchText: `${id} ${title} ${alias} ${description}`,
  }));

  return [...courses, ...labs, ...terms];
}

export function searchSite(items: SearchItem[], query: string): SearchItem[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  if (!normalizedQuery) return [];

  return items
    .map((item, index) => {
      const title = item.title.toLocaleLowerCase();
      const content = item.searchText.toLocaleLowerCase();
      const score = title === normalizedQuery ? 0
        : title.startsWith(normalizedQuery) ? 1
        : title.includes(normalizedQuery) ? 2
        : content.includes(normalizedQuery) ? 3
        : Number.POSITIVE_INFINITY;
      return { item, index, score };
    })
    .filter(({ score }) => Number.isFinite(score))
    .sort((a, b) => a.score - b.score || a.index - b.index)
    .slice(0, 12)
    .map(({ item }) => item);
}
