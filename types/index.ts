// ── TYPES — Solyndis Venture System ─────────────────────────────────────────

export interface StartupInput {
  ideaDescription: string;
  status: 'idea' | 'prototype' | 'mvp';
  hasTeam: 'yes' | 'no' | 'partial';
  targetAudience: string;
  problemStatement: string;
  monetization?: string;
  marketSize?: string;
  competitors?: string;
  traction?: string;
  fundingNeeded?: string;
}

export interface ScoreBreakdown {
  problemSolutionFit: number;
  marketPotential: number;
  teamFounderFit: number;
  businessModel: number;
  competitiveAdvantage: number;
  tractionSignals: number;
  executionRisk: number;
  exitPotential: number;
}

export interface RiskItem {
  category: string;
  risk: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  mitigation: string;
}

export interface RoadmapPhase {
  phase: string;
  duration: string;
  goal: string;
  keyTasks: string[];
  successMetric: string;
}

export interface MarketAnalysis {
  tam: string;
  sam: string;
  som: string;
  growthRate: string;
  keyTrends: string[];
}

export interface UnitEconomics {
  estimatedCAC: string;
  estimatedLTV: string;
  ltvCacRatio: string;
  paybackPeriod: string;
  marginPotential: string;
}

export interface CompetitiveMatrix {
  directCompetitors: string[];
  indirectCompetitors: string[];
  competitiveAdvantages: string[];
  moat: string;
}

export interface FounderAdvice {
  criticalActions: string[];
  shortTermMilestones: string[];
  fundraisingReadiness: string;
  keyHypothesesToValidate: string[];
}

export interface Benchmarks {
  similarStartups: string[];
  kazakhstanContext: string;
}

export type InvestmentVerdict = 'PASS' | 'CONSIDER' | 'STRONG_INTEREST' | 'DECLINE';

export interface EvaluationResponse {
  finalScore: number;
  investmentVerdict?: InvestmentVerdict;
  summary: string;
  breakdown: ScoreBreakdown;
  marketAnalysis?: MarketAnalysis;
  unitEconomics?: UnitEconomics;
  competitiveMatrix?: CompetitiveMatrix;
  riskMatrix?: RiskItem[];
  founderAdvice?: FounderAdvice;
  roadmap?: RoadmapPhase[];
  vcPerspective?: string;
  benchmarks?: Benchmarks;
  // Legacy (обратная совместимость)
  weaknesses?: string[];
  recommendations?: string[];
  disclaimer?: string;
}