import type { DailyRecord } from '../types';

export interface StatsSummary {
  dateRange: { from: string; to: string };
  completedCount: number;
  completionRate: number;
  streakDays: number;
}

export const calcStatsSummary = (
  records: DailyRecord[],
  from: string,
  to: string
): StatsSummary => {
  const filteredRecords = records.filter(
    (r) => r.date >= from && r.date <= to
  );

  const completedCount = filteredRecords.filter((r) => r.completed).length;
  const totalCount = filteredRecords.length;
  const completionRate = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  // Calculate streak
  const sortedRecords = records
    .filter((r) => r.completed)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  let streakDays = 0;
  const today = new Date();
  let currentDate = new Date(today);

  for (let i = 0; i < 365; i++) {
    const dateStr = currentDate.toISOString().split('T')[0];
    const hasRecord = sortedRecords.some((r) => r.date === dateStr);
    
    if (hasRecord) {
      streakDays++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }

  return {
    dateRange: { from, to },
    completedCount,
    completionRate,
    streakDays,
  };
};
