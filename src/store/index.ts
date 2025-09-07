import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Habit, DailyRecord, UIToast, ResultCalcMode, TimeAttackSession } from '../types';
import { calcStatsSummary } from '../utils/stats';
import { safeTry } from '../utils/safeTry';
import { startOfTodayISO } from '../utils/time';
import { StorageManager, STORAGE_KEYS } from '../utils/storage';

type HabitsSlice = {
  habits: Habit[];
  addHabit: (h: Omit<Habit, 'createdAt' | 'updatedAt'>) => void;
  updateHabit: (id: string, patch: Partial<Habit>) => void;
  removeHabit: (id: string) => void;
};

type RecordsSlice = {
  records: DailyRecord[];
  upsertRecord: (r: DailyRecord) => void;
  removeRecord: (id: string) => void;
};

type UISlice = {
  toasts: UIToast[];
  pushToast: (t: UIToast) => void;
  removeToast: (id: string) => void;
  resultMode: ResultCalcMode;
  setResultMode: (m: ResultCalcMode) => void;
};

type TimeAttackSlice = {
  timeAttackSessions: TimeAttackSession[];
  addTimeAttackSession: (session: TimeAttackSession) => void;
  updateTimeAttackSession: (id: string, patch: Partial<TimeAttackSession>) => void;
  removeTimeAttackSession: (id: string) => void;
};

type DerivedSlice = {
  today: string;
  getHabitById: (id: string) => Habit | undefined;
  getRecordsByHabit: (habitId: string, from?: string, to?: string) => DailyRecord[];
  getStats: (from: string, to: string) => ReturnType<typeof calcStatsSummary>;
};

export type AppState = HabitsSlice & RecordsSlice & UISlice & TimeAttackSlice & DerivedSlice;

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      habits: [],
      addHabit: (h) => set((s) => ({
        habits: [...s.habits, { ...h, createdAt: Date.now(), updatedAt: Date.now() }],
      })),
      updateHabit: (id, patch) => set((s) => ({
        habits: s.habits.map((x) => (x.id === id ? { ...x, ...patch, updatedAt: Date.now() } : x)),
      })),
      removeHabit: (id) => set((s) => ({
        habits: s.habits.filter((x) => x.id !== id),
        records: s.records.filter((r) => r.habitId !== id),
      })),

      records: [],
      upsertRecord: (r) =>
        set((s) => {
          const i = s.records.findIndex((x) => x.id === r.id);
          if (i >= 0) {
            const next = [...s.records];
            next[i] = { ...next[i], ...r };
            return { records: next };
          }
          return { records: [...s.records, r] };
        }),
      removeRecord: (id) => set((s) => ({ records: s.records.filter((x) => x.id !== id) })),

      toasts: [],
      pushToast: (t) => set((s) => ({ toasts: [...s.toasts, t] })),
      removeToast: (id) => set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) })),
      resultMode: 'daily',
      setResultMode: (m) => set(() => ({ resultMode: m })),

      today: startOfTodayISO(),
      getHabitById: (id) => get().habits.find((h) => h.id === id),
      getRecordsByHabit: (habitId, from, to) => {
        const { records } = get();
        return records.filter((r) => {
          if (r.habitId !== habitId) return false;
          if (from && r.date < from) return false;
          if (to && r.date > to) return false;
          return true;
        });
      },
      getStats: (from, to) =>
        safeTry(() => calcStatsSummary(get().records, from, to), {
          dateRange: { from, to },
          completedCount: 0,
          completionRate: 0,
          streakDays: 0,
        }),

      // タイムアタックセッション管理
      timeAttackSessions: [],
      addTimeAttackSession: (session) => set((s) => ({
        timeAttackSessions: [...s.timeAttackSessions, session],
      })),
      updateTimeAttackSession: (id, patch) => set((s) => ({
        timeAttackSessions: s.timeAttackSessions.map((x) => 
          x.id === id ? { ...x, ...patch } : x
        ),
      })),
      removeTimeAttackSession: (id) => set((s) => ({
        timeAttackSessions: s.timeAttackSessions.filter((x) => x.id !== id),
      })),
    }),
    {
      name: 'habit-app-v1',
      storage: createJSONStorage(() => ({
        getItem: async (name: string) => {
          return await StorageManager.getItem(name);
        },
        setItem: async (name: string, value: any) => {
          await StorageManager.setItem(name, value);
        },
        removeItem: async (name: string) => {
          await StorageManager.removeItem(name);
        },
      })),
      partialize: (s) => ({ 
        habits: s.habits, 
        records: s.records, 
        resultMode: s.resultMode,
        timeAttackSessions: s.timeAttackSessions,
      }),
      version: 1,
    }
  )
);
