export type FiveElement = 'wood' | 'fire' | 'earth' | 'metal' | 'water';
export type YinYang = 'yin' | 'yang';

export interface HeavenlyStem {
  name: string;
  hanja: string;
  element: FiveElement;
  yinYang: YinYang;
  number: number;
}

export interface EarthlyBranch {
  name: string;
  hanja: string;
  element: FiveElement;
  yinYang: YinYang;
  animal: string;
  hiddenStems: string[];
  number: number;
}

export interface SajuPillar {
  stem: string;
  branch: string;
}

export interface SajuPillars {
  year: SajuPillar;
  month: SajuPillar;
  day: SajuPillar;
  hour: SajuPillar | null;
}

export interface FiveElementCount {
  wood: number;
  fire: number;
  earth: number;
  metal: number;
  water: number;
  dominant: FiveElement;
  lacking: FiveElement[];
}

export interface DayMasterInfo {
  stem: HeavenlyStem;
  element: FiveElement;
  yinYang: YinYang;
  strength: 'strong' | 'weak' | 'neutral';
  characteristics: string[];
}

export interface TenGodAnalysis {
  [key: string]: number;
}

export interface SpecialFormation {
  name: string;
  type: string;
  element?: FiveElement;
  description: string;
  strength: 'strong' | 'moderate' | 'weak';
}

export interface LuckyElements {
  favorable: FiveElement[];
  unfavorable: FiveElement[];
  supporting: FiveElement[];
}

export interface SajuResult {
  pillars: SajuPillars;
  fiveElements: FiveElementCount;
  tenGods: TenGodAnalysis;
  dayMaster: DayMasterInfo;
  specialFormations: SpecialFormation[];
  luckyElements: LuckyElements;
}

export interface BirthInfo {
  year: number;
  month: number;
  day: number;
  hour?: number;
  minute?: number;
  isLunar?: boolean;
  gender: 'male' | 'female';
}

export interface StudentInfo {
  name: string;
  birthYear: number;
  birthMonth: number;
  birthDay: number;
  birthHour?: number;
  gender: 'male' | 'female';
  grade?: number;
  school?: string;
}

export interface MBTIMatchingReason {
  dimension: string;
  sajuEvidence: string;
  tendency: string;
  strength: string;
}

export interface MBTIPrimaryType {
  type: string;
  confidence: number;
  koreanName: string;
  nickname: string;
  matchingReasons: MBTIMatchingReason[];
}

export interface MBTISecondaryType {
  type: string;
  confidence: number;
  koreanName: string;
  differenceFromPrimary: string;
}

export interface MBTIDescription {
  overview: string;
  strengths: string[];
  weaknesses: string[];
  famousPeople: string[];
  compatibleTypes: string[];
  challengingTypes: string[];
}

export interface SajuMBTIFusion {
  uniqueBlend: string;
  hiddenPotential: string;
  growthPath: string;
  cautionPoints: string[];
}

export interface StudentApplications {
  studyStyle: string;
  socialStyle: string;
  careerHints: string;
  stressPattern: string;
}

export interface MBTIResult {
  primaryMBTI: MBTIPrimaryType;
  secondaryMBTI: MBTISecondaryType;
  mbtiDescription: MBTIDescription;
  sajuMBTIFusion: SajuMBTIFusion;
  studentApplications: StudentApplications;
  funFacts: string[];
}

export interface SajuInterpretation {
  summary: {
    title: string;
    content: string;
  };
  personality: {
    title: string;
    strengths: string[];
    weaknesses: string[];
    content: string;
  };
  intellect: {
    title: string;
    learningStyle: string;
    bestSubjects: string[];
    studyTips: string[];
    content: string;
  };
  socialRelations: {
    title: string;
    socialStyle: string;
    friendshipTips: string[];
    content: string;
  };
  careerAptitude: {
    title: string;
    suitableFields: string[];
    suitableCareers: string[];
    content: string;
  };
  healthTendency: {
    title: string;
    vulnerableAreas: string[];
    healthTips: string[];
    content: string;
  };
  luckyFactors: {
    title: string;
    luckyColors: string[];
    luckyNumbers: number[];
    luckyDirections: string[];
    luckyItems: string[];
  };
  yearFortune: {
    title: string;
    overall: string;
    content: string;
    advice: string;
  };
  parentAdvice: {
    title: string;
    communicationTips: string[];
    supportMethods: string[];
    content: string;
  };
}
