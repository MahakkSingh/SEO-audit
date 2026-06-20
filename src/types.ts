export interface MetaItemAnalysis {
  title?: string;
  description?: string;
  status: 'optimal' | 'warning' | 'error';
  message: string;
  recommendation: string;
}

export interface HeadingUnit {
  headings: string[];
  status: 'optimal' | 'warning' | 'error';
  message: string;
  recommendation: string;
}

export interface KeywordDensity {
  keyword: string;
  density: number;
  status: 'good' | 'low' | 'stuffed';
}

export interface KeywordOptimization {
  foundKeywords: KeywordDensity[];
  status: 'optimal' | 'warning' | 'error';
  recommendation: string;
}

export interface CodeMetric {
  loadTime: number; // in seconds
  sizeBytes: number; // e.g. bytes
  requests: number;
  status: 'optimal' | 'warning' | 'error';
  recommendation: string;
}

export interface ReadabilityAnalysis {
  score: number;
  level: string;
  status: 'optimal' | 'warning' | 'error';
  recommendation: string;
}

export interface AuditSection {
  status: 'optimal' | 'warning' | 'error';
  message: string;
  recommendation: string;
}

export interface RecommendAction {
  id: string;
  title: string;
  description: string;
  category: 'critical' | 'important' | 'warning' | 'opportunity';
  impact: 'high' | 'medium' | 'low';
  type: 'critical' | 'important' | 'quick-win' | 'long-term';
  effort: 'low' | 'medium' | 'high';
}

export interface ActionPlanStep {
  step: number;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
}

export interface AdvancedMetaDetails {
  canonicalUrl?: string;
  robotsMeta?: string;
  openGraph?: {
    title?: string;
    description?: string;
    image?: string;
    type?: string;
    siteName?: string;
  };
  twitterCard?: {
    cardType?: string;
    title?: string;
    description?: string;
    image?: string;
  };
}

export interface SEOReport {
  id: string;
  url: string;
  timestamp: string;
  overallScore: number;
  performanceScore: number;
  contentScore: number;
  mobileScore: number;
  uxScore: number;
  technicalScore: number;
  
  metaTitleAnalysis: MetaItemAnalysis;
  metaDescriptionAnalysis: MetaItemAnalysis;
  headingStructure: HeadingUnit;
  keywordOptimization: KeywordOptimization;
  internalLinking: AuditSection;
  readability: ReadabilityAnalysis;
  ctaImprovements: AuditSection;
  mobileSuggestions: AuditSection;
  pageSpeed: CodeMetric;
  accessibility: AuditSection;
  advancedMetadata?: AdvancedMetaDetails;
  
  issues: RecommendAction[];
  actionPlan: ActionPlanStep[];
}

export interface ContentGapItem {
  topic: string;
  competitorRanking: string;
  userRanking: string;
  opportunity: string;
}

export interface KeywordOpportunityItem {
  keyword: string;
  searchVolume: number;
  competitorDifficulty: 'Easy' | 'Medium' | 'Hard';
  relevance: 'High' | 'Medium' | 'Low';
}

export interface RoadmapPhase {
  phase: string;
  actions: string[];
  timeline: string;
}

export interface CompetitorAnalysis {
  id: string;
  url: string;
  competitorUrl: string;
  timestamp: string;
  competitorStrengths: string[];
  competitorWeaknesses: string[];
  contentGapAnalysis: ContentGapItem[];
  keywordOpportunities: KeywordOpportunityItem[];
  improvementRoadmap: RoadmapPhase[];
}

export interface AuditHistoryItem {
  id: string;
  url: string;
  timestamp: string;
  overallScore: number;
}
