export type Tag = 'AI' | 'Frontend' | 'Здоровье' | 'Карьера';

export interface NewsItem {
  id: string;
  title: string;
  description: string;
  source: string;
  readTime: string;
  tag: Tag;
}

export interface Habit {
  id: string;
  title: string;
  tag: Tag;
  completed: boolean;
}

export interface LogEntry {
  id: string;
  message: string;
  timestamp: number;
}