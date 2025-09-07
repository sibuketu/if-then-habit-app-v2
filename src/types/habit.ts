import type { ID, ISODate } from "./common";

export type HabitType = 'if-then' | 'timed' | 'irregular-avoidance' | 'irregular-execution';
export type HabitFrequency = 'daily' | 'weekly' | 'interval';
export type HabitPriority = 0 | 1 | 2 | 3; // 0-3
export type RecordType = 'simple' | 'score-attack' | 'time-attack';
export type HabitResult = 'victory' | 'alternative' | 'defeat' | null;

export interface Habit {
  id: ID;
  type: HabitType;
  name: string;
  ifCondition: string;
  thenAction: string;
  thenChain: string[]; // 連鎖する行動
  estimatedTime?: string; // だいたい何時に発生するか
  enableTimeNotification?: boolean; // 時間通知を有効にするか
  notificationSettings?: {
    enabled: boolean; // 通知の有効/無効
    time?: string; // 通知時間
    days?: string[]; // 通知する曜日
    type?: 'speedrun' | 'diary' | 'reminder'; // 通知タイプ
  };
  recordType?: RecordType; // 記録タイプ
  recordSettings?: {
    targetScore?: number; // スコア目標
    targetTime?: number; // タイム目標（分）
    unit?: string; // 単位（回、分など）
  };
  startTime?: string; // 時間指定型の開始時間
  graceMinutes?: number; // 猶予時間（分）
  enableStartNotification?: boolean; // 開始時間通知
  frequency: HabitFrequency;
  selectedDays: {
    monday: boolean;
    tuesday: boolean;
    wednesday: boolean;
    thursday: boolean;
    friday: boolean;
    saturday: boolean;
    sunday: boolean;
  };
  intervalDays: number;
  endDate?: string;
  difficulty: number; // 予測しんどさ 1-10
  impact: number; // 人生への影響度 1-10
  predictedMood?: number; // 予測気分 1-10（習慣実行前の気分予測）
  otherNotes?: string;
  irregularSettings: IrregularSetting[];
  version: number;
  createdAt: ISODate;
  updatedAt: ISODate;
}

export interface HabitLog {
  id: ID;
  habitId: ID;
  date: ISODate; // "YYYY-MM-DD"
  result: HabitResult;
  actualDifficulty: number; // 実際のしんどさ 1-10
  notes?: string;
  timestamp: ISODate;
  // スコアチャレンジ・タイムアタック用
  scoreValue?: number;
  timeValue?: number; // 分単位
  targetScore?: number;
  targetTime?: number;
  // 気分トラッキング用
  predictedMood?: number; // 予測気分 1-10（習慣実行前の気分予測）
  actualMood?: number; // 結果気分 1-10（習慣実行後の実際の気分）
}

export interface IrregularSetting {
  id: string;
  condition: string;
  action: string;
  type: 'avoidance' | 'execution' | 'alternative';
  priority: number; // 優先度 1-5
  enabled: boolean;
}

export interface HabitStats {
  totalRecords: number;
  successRecords: number;
  successRate: number;
  consecutiveDays: number;
  twoDayRuleApplied: number;
  recordUpdateCount: number;
}

export interface TimerState {
  isRunning: boolean;
  elapsedTime: number;
  startTime: number | null;
}

export interface RecordValues {
  score?: number;
  time?: number;
}
