import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BarChart3, TrendingUp, Calendar, Target, Trophy, Activity, PieChart } from 'lucide-react';
import { useAppStore } from '../../store';

interface AnalyticsData {
  totalHabits: number;
  completedToday: number;
  completionRate: number;
  currentStreak: number;
  bestStreak: number;
  weeklyProgress: Array<{ date: string; completed: number; total: number }>;
  habitPerformance: Array<{ name: string; completionRate: number; streak: number }>;
}

const AnalyticsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { habits, records, getStats } = useAppStore();
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('week');

  const today = new Date().toISOString().split('T')[0];

  // 分析データの計算
  useEffect(() => {
    const calculateAnalytics = () => {
      const totalHabits = habits.length;
      const todayRecords = records.filter(r => r.date === today);
      const completedToday = todayRecords.filter(r => r.completed).length;
      const completionRate = totalHabits > 0 ? (completedToday / totalHabits) * 100 : 0;

      // 現在のストリーク計算
      let currentStreak = 0;
      let bestStreak = 0;
      let tempStreak = 0;

      const sortedRecords = records.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      const uniqueDates = [...new Set(sortedRecords.map(r => r.date))];

      for (const date of uniqueDates) {
        const dateRecords = records.filter(r => r.date === date);
        const allCompleted = dateRecords.length > 0 && dateRecords.every(r => r.completed);
        
        if (allCompleted) {
          tempStreak++;
          if (date === today) {
            currentStreak = tempStreak;
          }
          bestStreak = Math.max(bestStreak, tempStreak);
        } else {
          tempStreak = 0;
        }
      }

      // 週間進捗
      const weeklyProgress = [];
      for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        const dateRecords = records.filter(r => r.date === dateStr);
        const completed = dateRecords.filter(r => r.completed).length;
        weeklyProgress.push({
          date: dateStr,
          completed,
          total: totalHabits
        });
      }

      // 習慣別パフォーマンス
      const habitPerformance = habits.map(habit => {
        const habitRecords = records.filter(r => r.habitId === habit.id);
        const completedRecords = habitRecords.filter(r => r.completed);
        const completionRate = habitRecords.length > 0 ? (completedRecords.length / habitRecords.length) * 100 : 0;
        
        // 習慣別ストリーク
        let habitStreak = 0;
        const habitDates = habitRecords.map(r => r.date).sort().reverse();
        for (const date of habitDates) {
          const record = habitRecords.find(r => r.date === date);
          if (record?.completed) {
            habitStreak++;
          } else {
            break;
          }
        }

        return {
          name: habit.name,
          completionRate,
          streak: habitStreak
        };
      }).sort((a, b) => b.completionRate - a.completionRate);

      setAnalyticsData({
        totalHabits,
        completedToday,
        completionRate,
        currentStreak,
        bestStreak,
        weeklyProgress,
        habitPerformance
      });
    };

    calculateAnalytics();
  }, [habits, records, today]);

  // 週間進捗のグラフ描画
  const renderWeeklyChart = () => {
    if (!analyticsData) return null;

    const maxValue = Math.max(...analyticsData.weeklyProgress.map(p => p.total));
    const days = ['日', '月', '火', '水', '木', '金', '土'];

    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">週間進捗</h3>
        <div className="flex items-end justify-between h-32 space-x-2">
          {analyticsData.weeklyProgress.map((progress, index) => {
            const height = maxValue > 0 ? (progress.completed / maxValue) * 100 : 0;
            const isToday = progress.date === today;
            
            return (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div className="relative w-full h-full flex items-end">
                  <div
                    className={`w-full rounded-t-lg transition-all duration-300 ${
                      isToday ? 'bg-blue-500' : 'bg-gray-300'
                    }`}
                    style={{ height: `${height}%` }}
                  />
                </div>
                <div className="mt-2 text-xs text-gray-600">
                  {days[new Date(progress.date).getDay()]}
                </div>
                <div className="text-xs font-medium text-gray-900">
                  {progress.completed}/{progress.total}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // 習慣別パフォーマンス
  const renderHabitPerformance = () => {
    if (!analyticsData) return null;

    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">習慣別パフォーマンス</h3>
        <div className="space-y-3">
          {analyticsData.habitPerformance.slice(0, 5).map((habit, index) => (
            <div key={index} className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">{habit.name}</h4>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">{habit.streak}日連続</span>
                  <Trophy className="w-4 h-4 text-yellow-500" />
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(habit.completionRate, 100)}%` }}
                />
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-sm text-gray-600">完了率</span>
                <span className="text-sm font-medium text-gray-900">
                  {habit.completionRate.toFixed(1)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  if (!analyticsData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">データを読み込み中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex flex-col">
      {/* ヘッダー */}
      <div className="bg-white shadow-sm border-b border-gray-100 px-4 py-4">
        <div className="flex items-center">
          <button
            onClick={() => navigate('/app-selector')}
            className="mr-3 p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <BarChart3 className="text-orange-600" />
              分析ダッシュボード
            </h1>
            <p className="text-sm text-gray-600">習慣の統計と可視化</p>
          </div>
        </div>
      </div>

      {/* メインコンテンツ */}
      <div className="flex-1 p-4">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* サマリーカード */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">総習慣数</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsData.totalHabits}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">今日完了</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsData.completedToday}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Activity className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">完了率</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsData.completionRate.toFixed(1)}%</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <PieChart className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">現在のストリーク</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsData.currentStreak}日</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </div>
          </div>

          {/* 詳細分析 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 週間進捗 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              {renderWeeklyChart()}
            </div>

            {/* 習慣別パフォーマンス */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              {renderHabitPerformance()}
            </div>
          </div>

          {/* 追加統計 */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">詳細統計</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">{analyticsData.bestStreak}</div>
                <p className="text-sm text-gray-600">最高ストリーク</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {records.filter(r => r.completed).length}
                </div>
                <p className="text-sm text-gray-600">総完了回数</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {records.length > 0 ? (records.filter(r => r.completed).length / records.length * 100).toFixed(1) : 0}%
                </div>
                <p className="text-sm text-gray-600">全体完了率</p>
              </div>
            </div>
          </div>

          {/* モチベーション */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
            <div className="text-center">
              <h3 className="text-xl font-bold mb-2">素晴らしい進歩です！</h3>
              <p className="text-blue-100 mb-4">
                {analyticsData.currentStreak > 0 
                  ? `${analyticsData.currentStreak}日連続で習慣を続けています！`
                  : '今日から新しい習慣を始めましょう！'
                }
              </p>
              <button
                onClick={() => navigate('/habits')}
                className="px-6 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                習慣を確認する
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsScreen;
