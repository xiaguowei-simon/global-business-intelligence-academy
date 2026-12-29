import { describe, expect, it } from 'vitest';
import { ALL_COMPANIES, COMPANY_MAP, getCompaniesBySector } from '../data/companies';
import { BUSINESS_COURSES, COURSE_MAP } from '../data/courses';
import { CASE_STUDIES } from '../data/caseStudies';
import { FOUNDERS } from '../data/founders';
import { VALUE_CHAINS } from '../data/valueChains';
import { SECTORS } from '../data/sectors';
import { runGlobalSearch } from '../utils/search';

describe('Global Business Intelligence Academy — Data Integrity & Functional Tests', () => {
  it('contains at least 100 unique real companies across all 6 sectors', () => {
    expect(ALL_COMPANIES.length).toBeGreaterThanOrEqual(100);
    const ids = new Set(ALL_COMPANIES.map((c) => c.id));
    expect(ids.size).toBe(ALL_COMPANIES.length);

    for (const sector of SECTORS) {
      expect(getCompaniesBySector(sector.id, true).length).toBeGreaterThanOrEqual(12);
    }
  });

  it('includes every requested flagship company across all 6 categories', () => {
    const requiredIds = [
      'apple', 'microsoft', 'google', 'amazon', 'meta', 'nvidia', 'samsung', 'sony', 'tsmc',
      'nike', 'adidas', 'coca-cola', 'pepsico', 'mcdonalds', 'starbucks', 'costco', 'ikea',
      'lvmh', 'hermes', 'chanel', 'gucci', 'kering', 'prada',
      'toyota', 'tesla', 'volkswagen', 'bmw', 'mercedes-benz', 'byd',
      'tencent', 'alibaba', 'bytedance', 'huawei', 'xiaomi', 'meituan', 'pinduoduo',
      'nintendo', 'ea', 'rockstar', 'disney', 'netflix',
    ];
    for (const id of requiredIds) {
      expect(COMPANY_MAP[id], `Missing required company: ${id}`).toBeDefined();
    }
  });

  it('ensures every company has all 17 structured research fields populated and valid course references', () => {
    for (const c of ALL_COMPANIES) {
      expect(c.nameEn.trim().length).toBeGreaterThan(0);
      expect(c.nameZh.trim().length).toBeGreaterThan(0);
      expect(c.foundedYear).toBeGreaterThanOrEqual(1800);
      expect(c.basicInfo.oneLiner.trim().length).toBeGreaterThan(5);
      expect(c.basicInfo.fiscalDisclosureNote.trim().length).toBeGreaterThan(5);
      expect(c.founders.names.length).toBeGreaterThan(0);
      expect(c.founders.originStory.trim().length).toBeGreaterThan(10);
      expect(c.history.length).toBeGreaterThanOrEqual(3);
      expect(c.strategicPivots.length).toBeGreaterThanOrEqual(2);
      expect(c.coreProducts.length).toBeGreaterThanOrEqual(2);
      expect(c.businessModel.canvas.valueProposition.trim().length).toBeGreaterThan(5);
      expect(c.revenueStreams.segments.length).toBeGreaterThan(0);
      expect(c.revenueStreams.reportedRevenueNote.trim().length).toBeGreaterThan(5);
      expect(c.costStructure.majorDrivers.length).toBeGreaterThan(0);
      expect(c.brandPositioning.mentalPosition.trim().length).toBeGreaterThan(5);
      expect(c.marketingStrategy.acquisitionChannels.length).toBeGreaterThan(0);
      expect(c.competitiveAdvantages.moats.length).toBeGreaterThan(0);
      expect(c.competitors.length).toBeGreaterThanOrEqual(2);
      expect(c.valueChain.ownPosition.trim().length).toBeGreaterThan(5);
      expect(c.successCase.title.trim().length).toBeGreaterThan(2);
      expect(c.failureCase.title.trim().length).toBeGreaterThan(2);
      expect(c.lessons.length).toBeGreaterThanOrEqual(2);
      for (const lesson of c.lessons) {
        expect(
          COURSE_MAP[lesson.relatedCourseId],
          `Invalid course reference "${lesson.relatedCourseId}" in company "${c.id}"`
        ).toBeDefined();
      }
      expect(c.sources.references.length).toBeGreaterThan(0);
      expect(c.sources.dataYear.trim().length).toBeGreaterThan(0);
      expect(c.sources.updatedAt.trim().length).toBeGreaterThan(0);
    }
  });

  it('verifies curriculum, case studies, founders, and value chains link cleanly to existing companies', () => {
    expect(BUSINESS_COURSES.length).toBeGreaterThanOrEqual(14);
    for (const course of BUSINESS_COURSES) {
      expect(course.quiz.options.length).toBe(4);
      expect(course.quiz.correctIndex).toBeGreaterThanOrEqual(0);
      expect(course.quiz.correctIndex).toBeLessThan(4);
      for (const ex of course.realExamples) {
        expect(COMPANY_MAP[ex.companyId], `Broken example companyId ${ex.companyId}`).toBeDefined();
      }
    }

    expect(CASE_STUDIES.length).toBeGreaterThanOrEqual(8);
    for (const cs of CASE_STUDIES) {
      for (const cid of cs.involvedCompanyIds) {
        expect(COMPANY_MAP[cid], `Broken case study companyId ${cid}`).toBeDefined();
      }
      for (const courseId of cs.relatedCourseIds) {
        expect(COURSE_MAP[courseId], `Broken case study courseId ${courseId}`).toBeDefined();
      }
    }

    expect(FOUNDERS.length).toBeGreaterThanOrEqual(25);
    for (const vc of VALUE_CHAINS) {
      expect(vc.nodes.length).toBeGreaterThanOrEqual(3);
      for (const node of vc.nodes) {
        for (const cid of node.companyIds) {
          expect(COMPANY_MAP[cid], `Broken value chain companyId ${cid}`).toBeDefined();
        }
      }
    }
  });

  it('supports global search across companies, courses, case studies, and founders', () => {
    const appleRes = runGlobalSearch('Apple');
    expect(appleRes.companies.some((c) => c.id === 'apple')).toBe(true);

    const moatRes = runGlobalSearch('护城河');
    expect(moatRes.courses.some((c) => c.id === 'economic-moat')).toBe(true);

    const emptyRes = runGlobalSearch('nonexistent-xyz-99999');
    expect(emptyRes.companies.length).toBe(0);
    expect(emptyRes.courses.length).toBe(0);
  });
});
