export type Subject = '국어' | '영어' | '수학' | '과학' | '역사';

export interface KeyConcept {
  concept: string;
  explanation: string;
}

export interface SimilarQuestion {
  question: string;
  type: 'multiple_choice' | 'short_answer';
  options?: string[];
  answer: string;
  explanation: string;
}

export interface FillInBlank {
  question: string;
  answer: string;
  hint: string;
}

export interface AnalysisResult {
  topic: string;
  analysis: string;
  keyConcepts: KeyConcept[];
  conceptSummary: string;
  similarQuestions: SimilarQuestion[];
  fillInBlanks: FillInBlank[];
}
