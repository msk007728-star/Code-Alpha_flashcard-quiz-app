export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  topic: string;
  studied: boolean;
  createdAt: string;
  updatedAt: string;
}

export type AppSection = 'dashboard' | 'study' | 'manage';

export type ThemeMode = 'light' | 'dark';

export type CardFilter = 'all' | 'studied' | 'unstudied';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}
