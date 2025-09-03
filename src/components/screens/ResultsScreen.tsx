import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BarChart3, TrendingUp, Calendar, Target, Award, Clock } from 'lucide-react';
import { useAppStore } from '../../store';
import { Habit, IrregularResult } from '../../types';

type Period = 'week' | 'month' | 'year';

const ResultsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { habits, records } = useAppStore();
  const [selectedPeriod, setSelectedPeriod] = useState<Period>('week');
  const [selectedHabit, setSelectedHabit] = useState<string>('all');

  const { startDate, endDate } = useMemo(() => {
    const today = new Date();
    const start = new Date(today);
    if (selectedPeriod === 'week') start.setDate(today.getDate() - 6);
    if (selectedPeriod === 'month') start.setDate(today.getDate() - 29);
    if (selectedPeriod === 'year') start.setFullYear(today.getFullYear() - 1);
    start.setHours(0, 0, 0, 0);
    today.setHours(23, 59, 59, 999);
    return { startDate: start, endDate: today };
  }, [selectedPeriod]);

  const periodRecords = useMemo(() => {
    return records.filter((r) => {
      const d = new Date(r.date);
      return d >= startDate && d <= endDate;
    });
  }, [records, startDate, endDate]);

  const filtered = useMemo(() => {
    if (selectedHabit === 'all') return periodRecords;
    return periodRecords.filter((r) => r.habitId === selectedHabit);
  }, [periodRecords, selectedHabit]);

  const stats = useMemo(() => {
    const totalLogs = filtered.length;
    const successfulLogs = filtered.filter((r) => r.completed).length;
    const successRate = totalLogs > 0 ? (successfulLogs / totalLogs) * 100 : 0;

    // 連続（completed 連日）
    const dates = Array.from(new Set(filtered.filter(r => r.completed).map((r) => r.date))).sort();
    let currentStreak = 0;
    let longestStreak = 0;
    let tmp = 0;
    for (let i = 0; i < dates.length; i++) {
      const prev = dates[i - 1];
      const cur = dates[i];
      if (!prev) { tmp = 1; longestStreak = Math.max(longestStreak, tmp); continue; }
      const diff = (new Date(cur).getTime() - new Date(prev).getTime()) / 86400000;
      if (diff === 1) { tmp += 1; } else { tmp = 1; }
      longestStreak = Math.max(longestStreak, tmp);
    }
    // 今日または昨日が含まれていれば currentStreak = tmp だが、簡易的に最終連続を currentStreak とする
    currentStreak = tmp;

    // 平均
    const scoreArr = filtered.map((r) => r.score).filter((x): x is number => typeof x === 'number');
    const timeArr = filtered.map((r) => r.durationMin).filter((x): x is number => typeof x === 'number');
    const averageScore = scoreArr.length ? scoreArr.reduce((a, b) => a + b, 0) / scoreArr.length : 0;
    const averageTime = timeArr.length ? timeArr.reduce((a, b) => a + b, 0) / timeArr.length : 0;

    // irregular 分布
    const resultDistribution = {
      victory: filtered.filter((r) => r.result === 'victory').length,
      alternative: filtered.filter((r) => r.result === 'alternative').length,
      defeat: filtered.filter((r) => r.result === 'defeat').length,
      normal: filtered.filter((r) => !r.result).length,
    };

    return { totalLogs, successfulLogs, successRate, currentStreak, longestStreak, averageScore, averageTime, resultDistribution };
  }, [filtered]);

  const dailyData = useMemo(() => {
    const days: Array<{ date: string; success: number; total: number; rate: number }> = [];
    const start = new Date(startDate);
    const end = new Date(endDate);
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const key = d.toISOString().split('T')[0];
      const day = filtered.filter((r) => r.date === key);
      const succ = day.filter((r) => r.completed).length;
      const tot = day.length;
      days.push({ date: key, success: succ, total: tot, rate: tot ? (succ / tot) * 100 : 0 });
    }
    return days;
  }, [filtered, startDate, endDate]);

  const habitTypeStats = useMemo(() => {
    const stats: Record<NonNullable<Habit['type']>, { total: number; success: number }> = {
      'if-then': { total: 0, success: 0 },
      'timed': { total: 0, success: 0 },
      'irregular-avoidance': { total: 0, success: 0 },
      'irregular-execution': { total: 0, success: 0 },
    };
    filtered.forEach((r) => {
      const h = habits.find((x) => x.id === r.habitId);
      if (!h) return;
      stats[h.type].total++;
      if (r.completed) stats[h.type].success++;
    });
    return stats;
  }, [filtered, habits]);

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('ja-JP', { month: 'short', day: 'numeric' });

  const periodLabel = selectedPeriod === 'week' ? '過去7日間' : selectedPeriod === 'month' ? '過去30日間' : '過去1年間';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-4">
            <button
              onClick={() => navigate('/')}
              className="mr-3 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900">結果・統計</h1>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value as Period)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="week">過去7日間</option>
                <option value="month">過去30日間</option>
                <option value="year">過去1年間</option>
              </select>
              <select
                value={selectedHabit}
                onChange={(e) => setSelectedHabit(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">全ての習慣</option>
                {habits.map((h) => (
                  <option key={h.id} value={h.id}>{h.name}</option>
                ))}
              </select>
            </div>
          </div>
              </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <SummaryCard icon={<BarChart3 className="h-8 w-8 text-blue-600" />} title="達成率" value={`${stats.successRate.toFixed(1)}%`} />
          <SummaryCard icon={<TrendingUp className="h-8 w-8 text-green-600" />} title="現在の連続" value={`${stats.currentStreak}日`} />
          <SummaryCard icon={<Award className="h-8 w-8 text-purple-600" />} title="最長連続" value={`${stats.longestStreak}日`} />
          <SummaryCard icon={<Calendar className="h-8 w-8 text-orange-600" />} title="記録数" value={`${stats.totalLogs}回`} />
              </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Daily progress */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">日別進捗（{periodLabel}）</h3>
              <div className="space-y-3">
              {dailyData.map((day, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-20 text-sm text-gray-600">{formatDate(day.date)}</div>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full transition-all duration-300" style={{ width: `${day.rate}%` }} />
                  </div>
                  <div className="w-16 text-sm text-gray-600 text-right">{day.success}/{day.total}</div>
                      </div>
                    ))}
                      </div>
                    </div>
                    
          {/* Habit type performance */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">習慣タイプ別パフォーマンス</h3>
            <div className="space-y-4">
              {(
                [
                  ['if-then', 'If-Then'],
                  ['timed', '時間指定'],
                  ['irregular-avoidance', '回避型'],
                  ['irregular-execution', '実行型'],
                ] as Array<[keyof typeof habitTypeStats, string]>
              ).map(([k, label]) => {
                const d = habitTypeStats[k];
                const rate = d.total ? (d.success / d.total) * 100 : 0;
                return (
                  <div key={k} className="flex items-center gap-4">
                    <div className="w-24 text-sm text-gray-600">{label}</div>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full transition-all duration-300" style={{ width: `${rate}%` }} />
                    </div>
                    <div className="w-16 text-sm text-gray-600 text-right">{rate.toFixed(1)}%</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

        {/* Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">スコア・時間統計</h3>
            <div className="space-y-4">
              {stats.averageScore > 0 && (
                <Row icon={<Target className="w-5 h-5 text-blue-600" />} label="平均スコア" value={stats.averageScore.toFixed(1)} />
              )}
              {stats.averageTime > 0 && (
                <Row icon={<Clock className="w-5 h-5 text-green-600" />} label="平均時間" value={`${stats.averageTime.toFixed(1)}分`} />
              )}
                    </div>
                  </div>
                  
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">結果分布</h3>
            <div className="space-y-3">
              <Row label="勝利" value={`${stats.resultDistribution.victory}回`} />
              <Row label="代替行動" value={`${stats.resultDistribution.alternative}回`} />
              <Row label="敗北" value={`${stats.resultDistribution.defeat}回`} />
              <Row label="通常記録" value={`${stats.resultDistribution.normal}回`} />
        </div>
      </div>
        </div>
      </main>
    </div>
  );
};

const SummaryCard: React.FC<{ icon: React.ReactNode; title: string; value: string }> = ({ icon, title, value }) => (
  <div className="bg-white rounded-lg shadow p-6">
    <div className="flex items-center">
      <div className="flex-shrink-0">{icon}</div>
      <div className="ml-5 w-0 flex-1">
        <dl>
          <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
          <dd className="text-lg font-medium text-gray-900">{value}</dd>
        </dl>
      </div>
    </div>
  </div>
);

const Row: React.FC<{ icon?: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-2">
      {icon}
      <span className="text-sm text-gray-600">{label}</span>
    </div>
    <span className="text-lg font-medium text-gray-900">{value}</span>
  </div>
);

export default ResultsScreen;