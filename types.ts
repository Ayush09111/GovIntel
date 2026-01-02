
export type Language = 'en' | 'hi';

export interface UserProfile {
  name: string;
  age: number;
  gender: string;
  income: number;
  occupation: string;
  disability: boolean;
  caste: string;
  isBPL: boolean;
  landOwned: number; // in acres
  district: string;
  state: string;
}

/**
 * Interface representing the evaluation results from Gemini API
 */
export interface EligibilityEvaluation {
  confidence: number;
  reason: string;
  reasonHi: string;
  verdict: 'Yes' | 'No' | 'Maybe';
}

export interface Scheme {
  id: string;
  name: string;
  nameHi: string;
  category: string;
  description: string;
  descriptionHi: string;
  benefits?: string;
  benefitsHi?: string;
  eligibilityRules: any;
  icon: string;
  applicableStates?: string[]; // New: List of states where the scheme is applicable. Undefined means National.
}

export interface DistrictStat {
  name: string;
  state: string;
  apps: number;
  rejected: number;
  approved: number;
  disbursed: number; // in Crores
}

export interface Application {
  id: string;
  schemeId: string;
  userId: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  date: string;
  remarks?: string;
}
