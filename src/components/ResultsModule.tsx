import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Animated,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width: screenWidth } = Dimensions.get('window');

interface HabitRecord {
  id: string;
  habitId: string;
  date: string;
  completed: boolean;
  predictedMood?: number;
  actualMood?: number;
  score?: number;
  time?: number;
}

interface Habit {
  id: string;
  name: string;
  type: string;
  recordType: 'simple' | 'score-attack' | 'time-attack';
}

export const ResultsModule: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('week');
  const [fadeAnim] = useState(new Animated.Value(1));
  const [slideAnim] = useState(new Animated.Value(0));
  const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);
  const [showDetailedView, setShowDetailedView] = useState(false);
  const [periodButtonAnim] = useState(new Animated.Value(1));

  // サンプルデータ
  const [habits] = useState<Habit[]>([
    { id: '1', name: '朝起きたら', type: 'morning', recordType: 'simple' },
  ]);

  const [records] = useState<HabitRecord[]>([
    { id: '1', habitId: '1', date: '2024-01-01', completed: true, predictedMood: 6, actualMood: 8 },
    { id: '2', habitId: '1', date: '2024-01-02', completed: true, predictedMood: 5, actualMood: 7 },
    { id: '3', habitId: '1', date: '2024-01-03', completed: false, predictedMood: 4, actualMood: 3 },
    { id: '4', habitId: '1', date: '2024-01-04', completed: true, predictedMood: 3, actualMood: 6 },
    { id: '5', habitId: '1', date: '2024-01-05', completed: true, predictedMood: 7, actualMood: 8 },
  ]);

  // 気分分析の計算
  const moodAnalysis = () => {
    const moodRecords = records.filter(r => r.predictedMood && r.actualMood);
    if (moodRecords.length === 0) return null;

    const avgPredicted = moodRecords.reduce((sum, r) => sum + (r.predictedMood || 0), 0) / moodRecords.length;
    const avgActual = moodRecords.reduce((sum, r) => sum + (r.actualMood || 0), 0) / moodRecords.length;
    const bias = avgActual - avgPredicted;

    return {
      avgPredicted: avgPredicted.toFixed(1),
      avgActual: avgActual.toFixed(1),
      bias: bias.toFixed(1),
      isNegativeBias: bias > 0,
      recordCount: moodRecords.length,
    };
  };

  const analysis = moodAnalysis();

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const handlePeriodChange = (period: 'week' | 'month' | 'year') => {
    console.log('期間選択ボタンがクリックされました:', period);
    
    // ボタンアニメーション
    Animated.sequence([
      Animated.timing(periodButtonAnim, {
        toValue: 0.8,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(periodButtonAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    // コンテンツアニメーション
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0.5,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();

    setSelectedPeriod(period);
    
    // 期間に応じたデータフィルタリング
    console.log(`期間を${period}に変更しました`);
  };

  const getStats = () => {
    const completedRecords = records.filter(r => r.completed);
    const totalRecords = records.length;
    const completionRate = totalRecords > 0 ? (completedRecords.length / totalRecords) * 100 : 0;
    
    return {
      completionRate: Math.round(completionRate),
      totalHabits: habits.length,
      completedToday: records.filter(r => r.completed && r.date === new Date().toISOString().split('T')[0]).length,
    };
  };

  const getMoodComparison = () => {
    const recordsWithMood = records.filter(r => r.predictedMood && r.actualMood);
    if (recordsWithMood.length === 0) return null;

    const avgPredicted = recordsWithMood.reduce((sum, r) => sum + (r.predictedMood || 0), 0) / recordsWithMood.length;
    const avgActual = recordsWithMood.reduce((sum, r) => sum + (r.actualMood || 0), 0) / recordsWithMood.length;
    const difference = avgActual - avgPredicted;

    let biasType = 'accurate';
    if (difference < -0.5) biasType = 'negative';
    else if (difference > 0.5) biasType = 'positive';

    return {
      avgPredicted: Math.round(avgPredicted * 10) / 10,
      avgActual: Math.round(avgActual * 10) / 10,
      difference: Math.round(difference * 10) / 10,
      biasType,
    };
  };

  const stats = getStats();
  const moodComparison = getMoodComparison();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* ヘッダー */}
      <View style={styles.header}>
        <Text style={styles.title}>リザルト</Text>
        <Text style={styles.subtitle}>習慣の成果を確認しよう</Text>
      </View>

      {/* 期間選択 */}
      <View style={styles.periodSelector}>
        {(['week', 'month', 'year'] as const).map((period) => (
          <Animated.View
            key={period}
            style={{
              transform: [{ scale: selectedPeriod === period ? periodButtonAnim : 1 }]
            }}
          >
            <TouchableOpacity
              style={[
                styles.periodButton,
                selectedPeriod === period && styles.selectedPeriodButton
              ]}
              onPress={() => handlePeriodChange(period)}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.periodButtonText,
                selectedPeriod === period && styles.selectedPeriodButtonText
              ]}>
                {period === 'week' ? '週' : period === 'month' ? '月' : '年'}
              </Text>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </View>

      {/* 統計カード */}
      <Animated.View style={[styles.statsContainer, { opacity: fadeAnim }]}>
        <View style={styles.statCard}>
          <Ionicons name="checkmark-circle" size={32} color="#00ff88" />
          <Text style={styles.statValue}>{stats.completionRate}%</Text>
          <Text style={styles.statLabel}>完了率</Text>
        </View>
        
        <View style={styles.statCard}>
          <Ionicons name="list" size={32} color="#00ffff" />
          <Text style={styles.statValue}>{stats.totalHabits}</Text>
          <Text style={styles.statLabel}>習慣数</Text>
        </View>
        
        <View style={styles.statCard}>
          <Ionicons name="today" size={32} color="#ff6b6b" />
          <Text style={styles.statValue}>{stats.completedToday}</Text>
          <Text style={styles.statLabel}>今日完了</Text>
        </View>
      </Animated.View>

      {/* 気分分析 */}
      {moodComparison && (
        <Animated.View style={[styles.moodSection, { opacity: fadeAnim }]}>
          <Text style={styles.sectionTitle}>予測気分 vs 実際の気分</Text>
          <View style={styles.moodCard}>
            <View style={styles.moodRow}>
              <Text style={styles.moodLabel}>予測気分</Text>
              <Text style={styles.moodValue}>{moodComparison.avgPredicted}</Text>
            </View>
            <View style={styles.moodRow}>
              <Text style={styles.moodLabel}>実際の気分</Text>
              <Text style={styles.moodValue}>{moodComparison.avgActual}</Text>
            </View>
            <View style={styles.moodRow}>
              <Text style={styles.moodLabel}>差</Text>
              <Text style={[
                styles.moodValue,
                { color: moodComparison.difference > 0 ? '#00ff88' : '#ff6b6b' }
              ]}>
                {moodComparison.difference > 0 ? '+' : ''}{moodComparison.difference}
              </Text>
            </View>
            <View style={styles.biasContainer}>
              <Text style={styles.biasLabel}>バイアス:</Text>
              <Text style={[
                styles.biasValue,
                { color: moodComparison.biasType === 'negative' ? '#ff6b6b' : 
                         moodComparison.biasType === 'positive' ? '#00ff88' : '#00ffff' }
              ]}>
                {moodComparison.biasType === 'negative' ? 'ネガティブ' :
                 moodComparison.biasType === 'positive' ? 'ポジティブ' : '正確'}
              </Text>
            </View>
          </View>
        </Animated.View>
      )}

      {/* 気分分析 */}
      {analysis && (
        <Animated.View style={[styles.moodAnalysisSection, { opacity: fadeAnim }]}>
          <Text style={styles.sectionTitle}>気分分析</Text>
          <View style={styles.moodAnalysisCard}>
            <View style={styles.moodComparison}>
              <View style={styles.moodItem}>
                <Text style={styles.moodLabel}>平均予測気分</Text>
                <Text style={styles.moodValue}>{analysis.avgPredicted}</Text>
              </View>
              <View style={styles.moodItem}>
                <Text style={styles.moodLabel}>平均結果気分</Text>
                <Text style={styles.moodValue}>{analysis.avgActual}</Text>
              </View>
              <View style={styles.moodItem}>
                <Text style={styles.moodLabel}>バイアス</Text>
                <Text style={[
                  styles.moodValue,
                  { color: analysis.isNegativeBias ? '#00ff88' : '#ff6b6b' }
                ]}>
                  {analysis.isNegativeBias ? '+' : ''}{analysis.bias}
                </Text>
              </View>
            </View>
            
            <View style={styles.biasInsight}>
              <Text style={styles.biasInsightTitle}>
                {analysis.isNegativeBias ? '🎉 ポジティブサプライズ！' : '😔 ネガティブバイアス'}
              </Text>
              <Text style={styles.biasInsightText}>
                {analysis.isNegativeBias 
                  ? `実際の気分は予測より${analysis.bias}ポイント高く、習慣の効果を過小評価していました。次回はもっと楽観的に！`
                  : `実際の気分は予測より${Math.abs(parseFloat(analysis.bias))}ポイント低く、習慣への不安が大きすぎるかもしれません。`
                }
              </Text>
            </View>
            
            <Text style={styles.recordCount}>
              分析対象: {analysis.recordCount}回の記録
            </Text>
          </View>
        </Animated.View>
      )}

      {/* 習慣別パフォーマンス */}
      <Animated.View style={[styles.habitsSection, { opacity: fadeAnim }]}>
        <Text style={styles.sectionTitle}>習慣別パフォーマンス</Text>
        {habits.map((habit) => {
          const habitRecords = records.filter(r => r.habitId === habit.id);
          const habitStats = {
            completed: habitRecords.filter(r => r.completed).length,
            total: habitRecords.length,
            rate: habitRecords.length > 0 ? 
              Math.round((habitRecords.filter(r => r.completed).length / habitRecords.length) * 100) : 0,
          };

          return (
            <TouchableOpacity
              key={habit.id}
              style={styles.habitCard}
              onPress={() => {
                setSelectedHabit(habit);
                setShowDetailedView(true);
              }}
              activeOpacity={0.7}
            >
              <View style={styles.habitHeader}>
                <Text style={styles.habitName}>{habit.name}</Text>
                <View style={styles.habitTypeContainer}>
                  <Text style={styles.habitType}>{habit.recordType}</Text>
                  <Ionicons name="chevron-forward" size={16} color="#00ffff" />
                </View>
              </View>
              <View style={styles.habitStats}>
                <View style={styles.habitStat}>
                  <Text style={styles.habitStatValue}>{habitStats.rate}%</Text>
                  <Text style={styles.habitStatLabel}>完了率</Text>
                </View>
                <View style={styles.habitStat}>
                  <Text style={styles.habitStatValue}>{habitStats.completed}</Text>
                  <Text style={styles.habitStatLabel}>完了</Text>
                </View>
                <View style={styles.habitStat}>
                  <Text style={styles.habitStatValue}>{habitStats.total}</Text>
                  <Text style={styles.habitStatLabel}>総数</Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </Animated.View>

      {/* 詳細リザルト画面 */}
      {showDetailedView && selectedHabit && (
        <DetailedHabitResults
          habit={selectedHabit}
          records={records.filter(r => r.habitId === selectedHabit.id)}
          onClose={() => {
            setShowDetailedView(false);
            setSelectedHabit(null);
          }}
        />
      )}
    </ScrollView>
  );
};

// 詳細習慣リザルトコンポーネント
interface DetailedHabitResultsProps {
  habit: Habit;
  records: HabitRecord[];
  onClose: () => void;
}

const DetailedHabitResults: React.FC<DetailedHabitResultsProps> = ({
  habit,
  records,
  onClose,
}) => {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  // カレンダー表示用のデータ生成
  const generateCalendarData = () => {
    const firstDay = new Date(selectedYear, selectedMonth, 1);
    const lastDay = new Date(selectedYear, selectedMonth + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startDay = firstDay.getDay();

    const calendar = [];
    
    // 前月の空白日
    for (let i = 0; i < startDay; i++) {
      calendar.push(null);
    }
    
    // 当月の日付
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(selectedYear, selectedMonth, day);
      const dateString = date.toISOString().split('T')[0];
      const record = records.find(r => r.date === dateString);
      
      calendar.push({
        day,
        date: dateString,
        record,
        isToday: dateString === new Date().toISOString().split('T')[0],
      });
    }
    
    return calendar;
  };

  const calendarData = generateCalendarData();
  const completedRecords = records.filter(r => r.completed);
  const completionRate = records.length > 0 ? (completedRecords.length / records.length) * 100 : 0;

  return (
    <View style={styles.detailedOverlay}>
      <View style={styles.detailedContainer}>
        {/* ヘッダー */}
        <View style={styles.detailedHeader}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onClose}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={24} color="#ffffff" />
          </TouchableOpacity>
          <Text style={styles.detailedTitle}>{habit.name}</Text>
          <View style={styles.placeholder} />
        </View>

        {/* サマリー */}
        <View style={styles.summarySection}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryValue}>{completionRate.toFixed(1)}%</Text>
            <Text style={styles.summaryLabel}>完了率</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryValue}>{completedRecords.length}</Text>
            <Text style={styles.summaryLabel}>完了日数</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryValue}>{records.length}</Text>
            <Text style={styles.summaryLabel}>総日数</Text>
          </View>
        </View>

        {/* カレンダー */}
        <View style={styles.calendarSection}>
          <Text style={styles.sectionTitle}>カレンダー</Text>
          <View style={styles.calendarContainer}>
            <View style={styles.calendarHeader}>
              {['日', '月', '火', '水', '木', '金', '土'].map((day) => (
                <Text key={day} style={styles.calendarDayHeader}>{day}</Text>
              ))}
            </View>
            <View style={styles.calendarGrid}>
              {calendarData.map((dayData, index) => (
                <View key={index} style={styles.calendarDay}>
                  {dayData && (
                    <TouchableOpacity
                      style={[
                        styles.calendarDayButton,
                        dayData.isToday && styles.todayButton,
                        dayData.record?.completed && styles.completedButton,
                        !dayData.record?.completed && dayData.record && styles.failedButton,
                      ]}
                      activeOpacity={0.7}
                    >
                      <Text style={[
                        styles.calendarDayText,
                        dayData.isToday && styles.todayText,
                        dayData.record?.completed && styles.completedText,
                        !dayData.record?.completed && dayData.record && styles.failedText,
                      ]}>
                        {dayData.day}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* 記録一覧 */}
        <View style={styles.recordsSection}>
          <Text style={styles.sectionTitle}>記録一覧</Text>
          <ScrollView style={styles.recordsList} showsVerticalScrollIndicator={false}>
            {records.map((record) => (
              <View key={record.id} style={styles.recordItem}>
                <View style={styles.recordDate}>
                  <Text style={styles.recordDateText}>
                    {new Date(record.date).toLocaleDateString('ja-JP', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </Text>
                </View>
                <View style={styles.recordStatus}>
                  <View style={[
                    styles.statusIndicator,
                    record.completed ? styles.completedIndicator : styles.failedIndicator
                  ]} />
                  <Text style={[
                    styles.statusText,
                    record.completed ? styles.completedStatusText : styles.failedStatusText
                  ]}>
                    {record.completed ? '完了' : '未完了'}
                  </Text>
                </View>
                {record.predictedMood && record.actualMood && (
                  <View style={styles.moodInfo}>
                    <Text style={styles.moodText}>
                      予測: {record.predictedMood} → 実際: {record.actualMood}
                    </Text>
                  </View>
                )}
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  header: {
    padding: 20,
    backgroundColor: 'rgba(255, 107, 107, 0.1)',
    borderBottomWidth: 2,
    borderBottomColor: '#ff6b6b',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ff6b6b',
  },
  subtitle: {
    fontSize: 16,
    color: '#ffffff',
    opacity: 0.8,
    marginTop: 4,
  },
  periodSelector: {
    flexDirection: 'row',
    margin: 20,
    backgroundColor: 'rgba(255, 107, 107, 0.05)',
    borderRadius: 12,
    padding: 4,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  selectedPeriodButton: {
    backgroundColor: '#ff6b6b',
  },
  periodButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  selectedPeriodButtonText: {
    color: '#ffffff',
  },
  statsContainer: {
    flexDirection: 'row',
    margin: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 107, 107, 0.05)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ff6b6b',
    padding: 20,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.8,
    marginTop: 4,
  },
  moodSection: {
    margin: 20,
    backgroundColor: 'rgba(255, 107, 107, 0.05)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ff6b6b',
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ff6b6b',
    marginBottom: 16,
  },
  moodCard: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 12,
    padding: 16,
  },
  moodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  moodLabel: {
    fontSize: 16,
    color: '#ffffff',
  },
  moodValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00ffff',
  },
  biasContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  biasLabel: {
    fontSize: 16,
    color: '#ffffff',
    marginRight: 8,
  },
  biasValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  habitsSection: {
    margin: 20,
    backgroundColor: 'rgba(255, 107, 107, 0.05)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ff6b6b',
    padding: 20,
  },
  habitCard: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  habitHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  habitName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  habitType: {
    fontSize: 12,
    color: '#ff6b6b',
    backgroundColor: 'rgba(255, 107, 107, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  habitStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  habitStat: {
    alignItems: 'center',
  },
  habitStatValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00ffff',
  },
  habitStatLabel: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.8,
    marginTop: 2,
  },
  // 気分分析のスタイル
  moodAnalysisSection: {
    margin: 20,
    backgroundColor: 'rgba(0, 255, 255, 0.05)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#00ffff',
    padding: 20,
  },
  moodAnalysisCard: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 12,
    padding: 16,
  },
  moodComparison: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  moodItem: {
    alignItems: 'center',
  },
  moodLabel: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.8,
    marginBottom: 4,
  },
  moodValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00ffff',
  },
  biasInsight: {
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  biasInsightTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
    textAlign: 'center',
  },
  biasInsightText: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.9,
    lineHeight: 20,
    textAlign: 'center',
  },
  recordCount: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.6,
    textAlign: 'center',
  },
  // 詳細リザルトのスタイル
  detailedOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    zIndex: 1000,
  },
  detailedContainer: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  detailedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 255, 255, 0.2)',
  },
  backButton: {
    padding: 8,
  },
  detailedTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00ffff',
  },
  placeholder: {
    width: 40,
  },
  summarySection: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: 'rgba(0, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#00ffff',
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00ffff',
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.8,
  },
  calendarSection: {
    padding: 20,
  },
  calendarContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
  },
  calendarHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  calendarDayHeader: {
    flex: 1,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: 'bold',
    color: '#00ffff',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  calendarDay: {
    width: '14.28%',
    aspectRatio: 1,
    padding: 2,
  },
  calendarDayButton: {
    flex: 1,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  todayButton: {
    backgroundColor: '#00ffff',
  },
  completedButton: {
    backgroundColor: '#00ff88',
  },
  failedButton: {
    backgroundColor: '#ff6b6b',
  },
  calendarDayText: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: '500',
  },
  todayText: {
    color: '#000000',
    fontWeight: 'bold',
  },
  completedText: {
    color: '#000000',
    fontWeight: 'bold',
  },
  failedText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  recordsSection: {
    flex: 1,
    padding: 20,
  },
  recordsList: {
    maxHeight: 200,
  },
  recordItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  recordDate: {
    width: 60,
  },
  recordDateText: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: '500',
  },
  recordStatus: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  completedIndicator: {
    backgroundColor: '#00ff88',
  },
  failedIndicator: {
    backgroundColor: '#ff6b6b',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '500',
  },
  completedStatusText: {
    color: '#00ff88',
  },
  failedStatusText: {
    color: '#ff6b6b',
  },
  moodInfo: {
    marginLeft: 12,
  },
  moodText: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.8,
  },
  habitTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});