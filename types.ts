export enum QuestionType {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  ESSAY = 'ESSAY'
}

export enum GradeLevel {
  GRADE_6 = 'Lớp 6',
  GRADE_7 = 'Lớp 7',
  GRADE_8 = 'Lớp 8',
  GRADE_9 = 'Lớp 9',
  ALL = 'Tổng hợp'
}

export interface Question {
  id: string;
  topicId: string; // Link specific questions to specific topics
  text: string;
  type: QuestionType;
  grade: GradeLevel;
  options?: string[]; // Only for Multiple Choice
  correctAnswer?: string; // Only for Multiple Choice (index or value)
  explanation?: string; // Static explanation for MC
  aiPromptContext?: string; // Context for AI to grade essay better
}

export interface QuizState {
  currentQuestionIndex: number;
  score: number;
  answers: Record<string, string>; // questionId -> userAnswer
  showResults: boolean;
  isGrading: boolean;
  essayFeedbacks: Record<string, EssayFeedback>; // questionId -> AI feedback
}

export interface EssayFeedback {
  score: number; // 0-10
  feedback: string;
  suggestion: string;
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  grade: GradeLevel;
  icon: string;
  theme?: string; // e.g., "Chủ đề A"
}