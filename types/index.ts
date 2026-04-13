// ─── Topic Registry ──────────────────────────────────────────────────────────
export interface Topic {
  id: string;
  slug: string;
  titleJa: string;
  titleEn: string;
  description: string;
  icon: string;
  order: number;
  questionCount: number;
  flashcardCount: number;
  estimatedReadMinutes: number;
}

// ─── Study Content ───────────────────────────────────────────────────────────
export type ContentBlockType =
  | 'heading'
  | 'paragraph'
  | 'keyterm'
  | 'list'
  | 'diagram'
  | 'table'
  | 'callout'
  | 'formula';

export interface ContentBlock {
  type: ContentBlockType;
  level?: 2 | 3;
  text?: string;
  term?: string;
  definition?: string;
  items?: string[];
  ordered?: boolean;
  rows?: string[][];
  caption?: string;
  variant?: 'tip' | 'warning' | 'note' | 'important';
  content?: ContentBlock[];
  lines?: string[];
}

export interface StudySection {
  id: string;
  title: string;
  blocks: ContentBlock[];
}

export interface KeyTerm {
  term: string;
  termJa?: string;
  definition: string;
  relatedTerms?: string[];
}

export interface StudyContent {
  topicId: string;
  sections: StudySection[];
  keyTerms: KeyTerm[];
  summary: string[];
}

// ─── Quiz / Questions ─────────────────────────────────────────────────────────
export type Difficulty = 'basic' | 'standard' | 'advanced';

export interface Choice {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  topicId: string;
  text: string;
  choices: Choice[];
  correctChoiceId: string;
  explanation: string;
  difficulty: Difficulty;
  tags: string[];
}

// ─── Flashcards ───────────────────────────────────────────────────────────────
export interface Flashcard {
  id: string;
  topicId: string;
  front: string;
  back: string;
  frontHint?: string;
  tags: string[];
}

// ─── Progress & State ─────────────────────────────────────────────────────────
export interface QuizAttempt {
  attemptId: string;
  timestamp: number;
  questionIds: string[];
  answers: Record<string, string>;
  score: number;
  durationSeconds: number;
}

export interface FlashcardStats {
  totalSeen: number;
  known: string[];
  unknown: string[];
  lastSession?: number;
}

export interface TopicProgress {
  topicId: string;
  studyCompleted: boolean;
  studyLastVisited?: number;
  quizAttempts: QuizAttempt[];
  flashcardStats: FlashcardStats;
}

export interface MockExamSession {
  examId: string;
  startTime: number;
  endTime?: number;
  questionIds: string[];
  answers: Record<string, string>;
  flagged: string[];
  submitted: boolean;
  score?: number;
  topicBreakdown?: Record<string, { correct: number; total: number }>;
}

export interface AppProgress {
  version: number;
  topics: Record<string, TopicProgress>;
  mockExams: MockExamSession[];
  streak: number;
  lastActiveDate?: string;
}
