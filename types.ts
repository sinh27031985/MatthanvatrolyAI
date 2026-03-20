
export enum Tab {
  GUARDIAN = 'guardian',
  CHAT = 'chat',
  TIMER = 'timer'
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export interface PostureStatus {
  distance: number;
  isSafe: boolean;
  isAttentive: boolean;
  message: string;
  focusScore: number; // Điểm tập trung từ 0-100
}

export interface SessionStats {
  focusMinutes: number;
  plantsGrown: number;
  totalXP: number;
}
