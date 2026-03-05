export interface InternshipPosition {
  id: string;
  role: string;
  roleCategory: string;
  internshipLevel: string;
  internshipPeriod: string;
  division: string;
  projectTitle: string;
  projectDescription: string;
  learningOutcomes: string;
  prerequisites: string;
  workLocation: string;
}

export interface FilterState {
  roleCategory: string;
  internshipLevel: string;
  internshipPeriod: string;
  division: string;
  workLocation: string;
  keyword: string;
  minScore: string;
}

export interface MatchResult {
  positionId: string;
  score: number;
  reasoning: string;
  matchedSkills: string[];
}

export interface MatchResponse {
  resumeSummary: string;
  matches: MatchResult[];
}
