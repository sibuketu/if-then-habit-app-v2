export type HabitType =
  | 'if-then'
  | 'timed'
  | 'irregular-avoidance'
  | 'irregular-execution';

export type RecordType = 'normal' | 'score-challenge' | 'time-attack';
export type IrregularResult = 'victory' | 'alternative' | 'defeat';

export interface HabitRecordSettings {
  targetScore?: number;
  targetTime?: number;  // 分
  unit?: string;
}

export interface Habit {
  id: string;
  type: HabitType;
  name: string;
  ifCondition: string;
  thenAction: string;
  thenChain: string[];
  estimatedTime?: number; // 分
  enableTimeNotification?: boolean;
  startTime?: string;     // 'HH:mm'
  graceMinutes?: number;
  enableStartNotification?: boolean;
  finalGoal: string;
  recordType: RecordType;
  recordSettings?: HabitRecordSettings;
  createdAt: number;
  updatedAt: number;
}

export interface DailyRecord {
  id: string;        // habitId-YYYY-MM-DD
  habitId: string;
  date: string;      // YYYY-MM-DD
  completed: boolean;
  score?: number;        // score-challenge
  durationMin?: number;  // time-attack
  result?: IrregularResult | null; // irregular用
  note?: string;         // メモ
}

export interface StatsSummary {
  dateRange: { from: string; to: string };
  completedCount: number;
  completionRate: number; // 0〜1
  streakDays: number;
  totalScore?: number;
  avgDurationMin?: number;
}

export type UIToast = { id: string; type: 'info' | 'success' | 'error'; message: string };
export type ResultCalcMode = 'daily' | 'weekly' | 'monthly';

// タイムアタック関連の型
export interface TimeAttackSession {
  id: string;
  habitId: string;
  habitName: string;
  startTime: number;
  endTime?: number;
  targetTime?: number;
  bestTime?: number;
  splits: Array<{
    name: string;
    time: number;
    splitTime: number;
  }>;
  isActive: boolean;
}

export interface Message {
  id: string;
  type: 'notification' | 'system' | 'achievement' | 'reminder';
  title: string;
  content: string;
  timestamp: string;
  read: boolean;
  priority: 'low' | 'medium' | 'high';
  action?: { type: 'link' | 'button'; label: string; url?: string };
}
