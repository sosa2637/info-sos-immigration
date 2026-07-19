export type ConfidenceLevel = 'High' | 'Medium' | 'Low';

export interface TraceableData<T> {
  value: T;
  sourceUrl?: string;
  sourceAuthority?: string;
  sourceLastCheckedAt?: string;
  confidenceLevel?: ConfidenceLevel;
}

export interface Country {
  _id: string;
  name: string;
  slug: string;
  overview: string;
  tierLevel: 1 | 2 | 3;
  
  // Financials
  tuitionMin: TraceableData<number>;
  tuitionMax: TraceableData<number>;
  livingCostMonthly: TraceableData<number>;
  proofOfFunds: TraceableData<number>;
  
  // Requirements
  diplomaRequired: string[];
  teachingLanguages: string[];
  
  // Specifics
  workDuringStudy: TraceableData<boolean>;
  
  // Decision Engine Base
  feasibilityBaseScore: number; 
}
