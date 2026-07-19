export type Certainty = 'منخفضة' | 'متوسطة' | 'مرتفعة';

export interface ClinicalCaseInput {
  presentingProblem: string;
  onset: string;
  duration: string;
  severity: 'غير محددة' | 'بسيطة' | 'متوسطة' | 'شديدة';
  frequency: string;
  impairment: string;
  risk: string;
  psychiatricHistory: string;
  familyHistory: string;
  medicalConditions: string;
  medications: string;
  substances: string;
  stressors: string;
  protectiveFactors: string;
  exclusions: string;
  traumaExposure: 'غير مقيم' | 'لا' | 'نعم';
  suddenEpisodes: 'غير مقيم' | 'لا' | 'نعم';
  elevatedMood: 'غير مقيم' | 'لا' | 'نعم';
}

export interface EvidenceRef {
  id: string;
  title: string;
  organization: string;
  year: number;
  version: string;
  locator: string;
  recommendation: string;
  evidenceLevel: string;
  reviewedAt: string;
  url: string;
  governance: {
    author: string;
    reviewer: string;
    createdAt: string;
    version: string;
    status: 'مسودة' | 'قيد المراجعة' | 'معتمد';
  };
}

export interface ClinicalHypothesis {
  id: string;
  label: string;
  rationale: string[];
  against: string[];
  missing: string[];
  confidence: Certainty;
  evidenceIds: string[];
}

export interface ScaleRecommendation {
  id: string;
  reason: string;
  prerequisites: string[];
  limitation: string;
  evidenceIds: string[];
}

export interface MentorPrompt {
  question: string;
  why: string;
  confirms: string;
  excludes: string;
  stopWhen: string;
  commonMistake: string;
}

export interface ReasoningResult {
  safety: { level: 'روتيني' | 'مرتفع' | 'عاجل'; reasons: string[]; action: string };
  hypotheses: ClinicalHypothesis[];
  medicalExclusions: string[];
  scales: ScaleRecommendation[];
  nextQuestions: MentorPrompt[];
  interventions: string[];
  limitations: string[];
}

export const emptyClinicalCase: ClinicalCaseInput = {
  presentingProblem: '', onset: '', duration: '', severity: 'غير محددة', frequency: '', impairment: '',
  risk: '', psychiatricHistory: '', familyHistory: '', medicalConditions: '', medications: '', substances: '',
  stressors: '', protectiveFactors: '', exclusions: '', traumaExposure: 'غير مقيم', suddenEpisodes: 'غير مقيم',
  elevatedMood: 'غير مقيم'
};
