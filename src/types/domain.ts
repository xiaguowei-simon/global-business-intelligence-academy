export type SectorId =
  | 'tech'
  | 'consumer'
  | 'luxury'
  | 'auto'
  | 'china-internet'
  | 'gaming-media';

export type ListingStatus = 'public' | 'private' | 'subsidiary';

export type MoatType =
  | '品牌溢价'
  | '网络效应'
  | '规模经济'
  | '转换成本'
  | '技术专利'
  | '生态锁定'
  | '供应链效率'
  | '特许稀缺';

export interface HistoryMilestone {
  year: number;
  event: string;
  significance: string;
}

export interface StrategicPivot {
  period: string;
  title: string;
  dilemma: string;
  decision: string;
  outcome: string;
}

export interface BusinessModelCanvas {
  valueProposition: string;
  customerSegments: string;
  channels: string;
  customerRelationships: string;
  keyResources: string;
  keyActivities: string;
  keyPartners: string;
  revenueMechanics: string;
  costFocus: string;
}

export interface CompetitorEntry {
  name: string;
  companyId?: string;
  battleground: string;
}

export interface CaseSnapshot {
  title: string;
  period: string;
  summary: string;
  takeaway: string;
}

export interface ValueChainProfile {
  upstream: string;
  ownPosition: string;
  downstream: string;
  bargainingPower: string;
}

export interface CompanyDossier {
  id: string;
  nameEn: string;
  nameZh: string;
  ticker: string;
  listingStatus: ListingStatus;
  sector: SectorId;
  secondarySectors?: SectorId[];
  country: string;
  headquarters: string;
  foundedYear: number;
  featured?: boolean;

  // 1. 企业基本信息
  basicInfo: {
    oneLiner: string;
    scaleReference: string;
    fiscalDisclosureNote: string;
    grossMarginProfile: string;
  };

  // 2. 创始人及创立背景
  founders: {
    names: string[];
    founderIds?: string[];
    originStory: string;
  };

  // 3. 发展历史
  history: HistoryMilestone[];

  // 4. 关键战略转折
  strategicPivots: StrategicPivot[];

  // 5. 核心产品与业务
  coreProducts: {
    name: string;
    role: string;
    description: string;
  }[];

  // 6. 商业模式
  businessModel: {
    archetype: string;
    summary: string;
    canvas: BusinessModelCanvas;
  };

  // 7. 收入来源
  revenueStreams: {
    segments: string[];
    monetizationLogic: string;
    reportedRevenueNote: string;
  };

  // 8. 成本结构
  costStructure: {
    majorDrivers: string[];
    marginCharacteristics: string;
  };

  // 9. 品牌定位
  brandPositioning: {
    targetAudience: string;
    priceTier: string;
    mentalPosition: string;
  };

  // 10. 营销策略
  marketingStrategy: {
    acquisitionChannels: string[];
    signaturePlaybook: string;
    retentionMechanism: string;
  };

  // 11. 核心竞争优势
  competitiveAdvantages: {
    moats: MoatType[];
    deepDive: string;
  };

  // 12. 主要竞争对手
  competitors: CompetitorEntry[];

  // 13. 产业链位置
  valueChain: ValueChainProfile;

  // 14. 成功案例
  successCase: CaseSnapshot;

  // 15. 失败案例
  failureCase: CaseSnapshot;

  // 16. 值得学习的商业经验
  lessons: {
    title: string;
    detail: string;
    relatedCourseId: string;
  }[];

  // 17. 信息来源与更新时间
  sources: {
    references: string[];
    dataYear: string;
    updatedAt: string;
  };
}

export interface SectorMeta {
  id: SectorId;
  nameZh: string;
  nameEn: string;
  tagline: string;
  accentColor: string;
  keyMetricsFocus: string[];
}

export interface BusinessCourse {
  id: string;
  order: number;
  category: '财务与盈利' | '护城河与竞争' | '增长与商业模式' | '资本与战略';
  titleZh: string;
  titleEn: string;
  readingMinutes: number;
  oneLineSummary: string;
  formulaOrFramework: string;
  plainAnalogy: string;
  coreExplanation: string[];
  realExamples: {
    companyId: string;
    companyName: string;
    type: '正面典范' | '反面警示' | '对比案例';
    explanation: string;
  }[];
  beginnerPitfalls: string[];
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  termAliases: string[];
}

export interface FounderProfile {
  id: string;
  nameEn: string;
  nameZh: string;
  nationality: string;
  era: string;
  companyIds: string[];
  companyNames: string[];
  roleSummary: string;
  background: string;
  signatureDecision: string;
  managementStyle: string;
  businessLegacy: string;
  sourceNote: string;
}

export interface CaseStudySpecial {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  readingMinutes: number;
  coreQuestion: string;
  involvedCompanyIds: string[];
  relatedCourseIds: string[];
  sections: {
    heading: string;
    body: string;
    keyFact?: string;
  }[];
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
  takeaways: string[];
  sources: string[];
  updatedAt: string;
}

export interface ValueChainNode {
  id: string;
  stage: '上游要素与核心器件' | '中游制造、整合与平台' | '下游渠道、终端与消费者';
  title: string;
  marginProfile: string;
  bargainingPower: '极强' | '较强' | '中等' | '受挤压';
  description: string;
  companyIds: string[];
  keyMechanism: string;
}

export interface ValueChainMap {
  id: string;
  title: string;
  subtitle: string;
  industryOverview: string;
  profitPoolInsight: string;
  nodes: ValueChainNode[];
  sources: string[];
}

export interface ResearchNote {
  id: string;
  companyId?: string;
  companyName?: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export type ResearchItemStatus = 'todo' | 'reading' | 'done';

export interface ResearchListItem {
  companyId: string;
  status: ResearchItemStatus;
  addedAt: string;
}

export interface CustomResearchList {
  id: string;
  name: string;
  description: string;
  items: ResearchListItem[];
  createdAt: string;
}

export interface UserWorkspaceState {
  bookmarkedCompanyIds: string[];
  completedCourseIds: string[];
  bookmarkedCaseIds: string[];
  compareCompanyIds: string[];
  notes: ResearchNote[];
  researchLists: CustomResearchList[];
}
