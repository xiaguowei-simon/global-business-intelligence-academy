import { ALL_COMPANIES } from '../data/companies';
import { BUSINESS_COURSES } from '../data/courses';
import { CASE_STUDIES } from '../data/caseStudies';
import { FOUNDERS } from '../data/founders';
import { BusinessCourse, CaseStudySpecial, CompanyDossier, FounderProfile } from '../types/domain';

export interface GlobalSearchResults {
  companies: CompanyDossier[];
  courses: BusinessCourse[];
  cases: CaseStudySpecial[];
  founders: FounderProfile[];
}

export function runGlobalSearch(query: string): GlobalSearchResults {
  const q = query.trim().toLowerCase();
  if (!q) {
    return {
      companies: ALL_COMPANIES.filter((c) => c.featured).slice(0, 8),
      courses: BUSINESS_COURSES.slice(0, 4),
      cases: CASE_STUDIES.slice(0, 3),
      founders: FOUNDERS.slice(0, 4),
    };
  }

  const companies = ALL_COMPANIES.filter((c) => {
    const haystack = [
      c.nameEn,
      c.nameZh,
      c.ticker,
      c.country,
      c.headquarters,
      c.basicInfo.oneLiner,
      c.businessModel.archetype,
      c.founders.names.join(' '),
      c.competitiveAdvantages.moats.join(' '),
      c.coreProducts.map((p) => p.name).join(' '),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  }).slice(0, 12);

  const courses = BUSINESS_COURSES.filter((c) => {
    const haystack = [
      c.titleZh,
      c.titleEn,
      c.oneLineSummary,
      c.category,
      c.termAliases.join(' '),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  }).slice(0, 6);

  const cases = CASE_STUDIES.filter((cs) => {
    const haystack = [cs.title, cs.subtitle, cs.category, cs.coreQuestion].join(' ').toLowerCase();
    return haystack.includes(q);
  }).slice(0, 5);

  const founders = FOUNDERS.filter((f) => {
    const haystack = [f.nameEn, f.nameZh, f.companyNames.join(' '), f.roleSummary]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  }).slice(0, 6);

  return { companies, courses, cases, founders };
}
