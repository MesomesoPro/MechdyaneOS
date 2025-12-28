
export enum ModuleCategory {
  MATH = 'Math',
  SCIENCE = 'Science',
  LANGUAGE = 'Language',
  PSYCHOLOGY = 'Psychology',
  ETHICS = 'Ethics',
  CAREER = 'Career'
}

export interface UserProfile {
  name: string;
  level: number;
  xp: number;
  nextLevelXp: number;
  streak: number;
  badges: Badge[];
  emotions: EmotionLog[];
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  unlocked: boolean;
  description: string;
}

export interface EmotionLog {
  timestamp: number;
  mood: 'happy' | 'focused' | 'anxious' | 'tired' | 'inspired';
  note: string;
}

export interface LearningModule {
  id: string;
  title: string;
  description: string;
  category: ModuleCategory;
  progress: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  icon: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}
