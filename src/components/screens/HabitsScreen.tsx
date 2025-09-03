import React, { useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, BarChart3, Activity, Trophy, PieChart, Target } from 'lucide-react';
import TooltipButton from '../TooltipButton';
import { useAppStore } from '../../store';
import { Habit, HabitType, RecordType } from '../../types';

const defaultNew: Omit<Habit, 'createdAt' | 'updatedAt'> = {
  id: '',
  type: 'if-then',
  name: '',
  ifCondition: '',
  thenAction: '',
  thenChain: [''],
  estimatedTime: undefined,
  enableTimeNotification: false,
  startTime: '',
  graceMinutes: 15,
  enableStartNotification: false,
  finalGoal: '',
  recordType: 'normal',
  recordSettings: { targetScore: 0, targetTime: 0, unit: '' },
};

const HabitsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { habits, records, addHabit, updateHabit, removeHabit } = useAppStore();
  const [editing, setEditing] = useState<Habit | null>(null);
  const [form, setForm] = useState(defaultNew);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [analyticsData, setAnalyticsData] = useState<any>(null);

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

      setAnalyticsData({
        totalHabits,
        completedToday,
        completionRate,
        currentStreak,
        bestStreak
      });
    };

    calculateAnalytics();
  }, [habits, records, today]);

  const isValid = useMemo(() => form.name.trim().length > 0, [form.name]);
  const onChange = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) =>
    setForm((s) => ({ ...s, [k]: v }));

  const startEdit = (h: Habit) => {
    setEditing(h);
    setForm({ ...h });
  };
  const resetForm = () => {
    setEditing(null);
    setForm(defaultNew);
  };

  const onSubmit = () => {
    if (!isValid) return;
    if (editing) {
      updateHabit(editing.id, { ...form });
      resetForm();
      } else {
      const id = crypto.randomUUID();
      addHabit({ ...form, id });
      resetForm();
    }
  };

  const addThenChain = () => onChange('thenChain', [...form.thenChain, '']);
  const removeThenChain = (i: number) =>
    onChange('thenChain', form.thenChain.filter((_, idx) => idx !== i));
  const updateThenChain = (i: number, v: string) =>
    onChange('thenChain', form.thenChain.map((c, idx) => (idx === i ? v : c)));

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100 px-4 py-4">
          <div className="flex items-center">
            <button
              onClick={() => navigate('/')}
              className="mr-3 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-gray-900">習慣管理</h1>
            <p className="text-sm text-gray-600">習慣の作成・編集・管理</p>
            </div>
          <button
            onClick={() => setShowAnalytics(!showAnalytics)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <BarChart3 className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4">
        <div className="max-w-3xl mx-auto">
          {showAnalytics && analyticsData ? (
            /* 分析ダッシュボード */
            <div className="space-y-6">
              <h2 className="text-xl font-semibold mb-4">分析ダッシュボード</h2>
              
              {/* サマリーカード */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">総習慣数</p>
                      <p className="text-2xl font-bold text-gray-900">{analyticsData.totalHabits}</p>
                </div>
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Target className="w-5 h-5 text-blue-600" />
              </div>
                          </div>
                            </div>

                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">今日完了</p>
                      <p className="text-2xl font-bold text-gray-900">{analyticsData.completedToday}</p>
                            </div>
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <Activity className="w-5 h-5 text-green-600" />
                            </div>
                        </div>
                      </div>

                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between">
                          <div>
                      <p className="text-sm font-medium text-gray-600">完了率</p>
                      <p className="text-2xl font-bold text-gray-900">{analyticsData.completionRate.toFixed(1)}%</p>
                          </div>
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <PieChart className="w-5 h-5 text-purple-600" />
                              </div>
                            </div>
                              </div>

                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between">
                            <div>
                      <p className="text-sm font-medium text-gray-600">現在のストリーク</p>
                      <p className="text-2xl font-bold text-gray-900">{analyticsData.currentStreak}日</p>
                            </div>
                    <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-yellow-600" />
                        </div>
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
                    onClick={() => setShowAnalytics(false)}
                    className="px-6 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-100 transition-colors"
                  >
                    習慣管理に戻る
              </button>
            </div>
              </div>
            </div>
          ) : (
            /* 習慣管理 */
            <div>
              <h2 className="text-xl font-semibold mb-4">習慣の管理</h2>

              {/* Form */}
              <div className="bg-white rounded-lg shadow p-4 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                    <label className="text-xs text-gray-600">名前</label>
                <input
                      className="w-full border rounded px-2 py-1"
                      value={form.name}
                      onChange={(e) => onChange('name', e.target.value)}
                    />
                  </div>

              <div>
                    <label className="text-xs text-gray-600">タイプ</label>
                    <select
                      className="w-full border rounded px-2 py-1"
                      value={form.type}
                      onChange={(e) => onChange('type', e.target.value as HabitType)}
                    >
                      <option value="if-then">If-Then</option>
                      <option value="timed">時間指定</option>
                      <option value="irregular-avoidance">不規則回避</option>
                      <option value="irregular-execution">不規則実行</option>
                    </select>
                    <div className="mt-1"><TooltipButton tooltipKey={form.type} /></div>
                </div>

                  <div className="md:col-span-2">
                    <label className="text-xs text-gray-600">If 条件</label>
                <input
                      className="w-full border rounded px-2 py-1"
                      value={form.ifCondition}
                      onChange={(e) => onChange('ifCondition', e.target.value)}
                />
              </div>

                  <div className="md:col-span-2">
                    <label className="text-xs text-gray-600">Then 行動</label>
                <input
                      className="w-full border rounded px-2 py-1"
                      value={form.thenAction}
                      onChange={(e) => onChange('thenAction', e.target.value)}
                />
              </div>

                  {form.type === 'if-then' && (
                    <div className="md:col-span-2">
                      <label className="text-xs text-gray-600">Then チェーン</label>
                      {form.thenChain.map((chain, i) => (
                        <div key={i} className="flex gap-2 mt-1">
                      <input
                            className="flex-1 border rounded px-2 py-1"
                            value={chain}
                            onChange={(e) => updateThenChain(i, e.target.value)}
                          />
                        <button
                            type="button"
                            onClick={() => removeThenChain(i)}
                            className="px-2 py-1 rounded bg-red-50 text-red-600"
                          >
                            削除
                        </button>
                    </div>
                  ))}
                  <button
                    type="button"
                        onClick={addThenChain}
                        className="mt-2 px-3 py-1 rounded bg-blue-50 text-blue-600"
                      >
                        追加
                  </button>
                      </div>
                  )}

                      <div>
                    <label className="text-xs text-gray-600">記録タイプ</label>
                    <select
                      className="w-full border rounded px-2 py-1"
                      value={form.recordType}
                      onChange={(e) => onChange('recordType', e.target.value as RecordType)}
                    >
                      <option value="normal">通常</option>
                      <option value="score-challenge">スコアチャレンジ</option>
                      <option value="time-attack">タイムアタック</option>
                    </select>
              </div>

                  {form.recordType === 'score-challenge' && (
                    <>
                    <div>
                        <label className="text-xs text-gray-600">目標スコア</label>
                      <input
                        type="number"
                          className="w-full border rounded px-2 py-1"
                          value={form.recordSettings?.targetScore ?? 0}
                          onChange={(e) =>
                            onChange('recordSettings', {
                              ...form.recordSettings,
                              targetScore: Number(e.target.value) || 0,
                            })
                          }
                      />
                    </div>
                    <div>
                        <label className="text-xs text-gray-600">単位</label>
                      <input
                          className="w-full border rounded px-2 py-1"
                          value={form.recordSettings?.unit ?? ''}
                          onChange={(e) =>
                            onChange('recordSettings', {
                              ...form.recordSettings,
                              unit: e.target.value,
                            })
                          }
                      />
                    </div>
                    </>
                  )}
                  {form.recordType === 'time-attack' && (
                    <>
                  <div>
                        <label className="text-xs text-gray-600">目標時間（分）</label>
                    <input
                      type="number"
                          className="w-full border rounded px-2 py-1"
                          value={form.recordSettings?.targetTime ?? 0}
                          onChange={(e) =>
                            onChange('recordSettings', {
                              ...form.recordSettings,
                              targetTime: Number(e.target.value) || 0,
                            })
                          }
                    />
                  </div>
                          <div>
                        <label className="text-xs text-gray-600">単位</label>
                              <input
                          className="w-full border rounded px-2 py-1"
                          value={form.recordSettings?.unit ?? ''}
                          onChange={(e) =>
                            onChange('recordSettings', {
                              ...form.recordSettings,
                              unit: e.target.value,
                            })
                          }
                        />
                            </div>
                    </>
                  )}
              </div>

                <div className="flex gap-2 mt-3">
                      <button
                    type="button"
                    onClick={onSubmit}
                    disabled={!isValid}
                    className="px-3 py-2 rounded bg-blue-600 text-white disabled:opacity-50"
                  >
                    {editing ? '更新' : '追加'}
                      </button>
                  {editing && (
                    <button type="button" onClick={resetForm} className="px-3 py-2 rounded bg-gray-100">
                      キャンセル
                    </button>
                  )}
                  </div>
                </div>

              {/* List */}
              <div className="bg-white rounded-lg shadow">
                <div className="p-4 border-b">
                  <h3 className="font-semibold">登録済みの習慣</h3>
                  </div>
                <ul className="divide-y">
                  {habits.map((h) => (
                    <li key={h.id} className="p-4 flex items-center justify-between">
                <div>
                        <div className="font-medium">{h.name}</div>
                        <div className="text-xs text-gray-500">
                          {h.ifCondition} → {h.thenAction}
                  </div>
                </div>
                      <div className="flex gap-2">
                        <button className="p-2 rounded bg-gray-100" onClick={() => { setEditing(h); setForm({ ...h }); }}>
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded bg-red-50 text-red-600" onClick={() => removeHabit(h.id)}>
                          <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                    </li>
                  ))}
                  {habits.length === 0 && <li className="p-4 text-sm text-gray-500">まだ習慣がありません。</li>}
                </ul>
                </div>
                </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HabitsScreen;
