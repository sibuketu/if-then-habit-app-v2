import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getDefaultNotificationSettings } from '../utils/notificationDefaults';

interface SpeedrunSession {
  id: string;
  habitName: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  completed: boolean;
  predictedMood?: number; // 予測気分 1-10
  actualMood?: number; // 結果気分 1-10
  notificationSettings?: {
    enabled: boolean;
    time?: string;
    type: 'speedrun';
  };
}

export const SpeedrunModule: React.FC = () => {
  const [sessions, setSessions] = useState<SpeedrunSession[]>([]);
  const [currentSession, setCurrentSession] = useState<SpeedrunSession | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [newHabitName, setNewHabitName] = useState('');
  const [showChainCreator, setShowChainCreator] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(1));
  const [predictedMood, setPredictedMood] = useState<number | null>(null);
  const [showMoodInput, setShowMoodInput] = useState(false);
  const [chainHabits, setChainHabits] = useState<string[]>([]);
  const [newChainHabit, setNewChainHabit] = useState('');

  // タイマー効果
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (currentSession && !currentSession.completed) {
      interval = setInterval(() => {
        setElapsedTime(Date.now() - currentSession.startTime.getTime());
      }, 100);
    }
    return () => clearInterval(interval);
  }, [currentSession]);

  const startSpeedrun = () => {
    if (!newHabitName.trim()) return;

    // 習慣スピードラン用の通知設定を取得
    const notificationSettings = getDefaultNotificationSettings('speedrun');

    const session: SpeedrunSession = {
      id: Date.now().toString(),
      habitName: newHabitName.trim(),
      startTime: new Date(),
      completed: false,
      predictedMood: predictedMood || undefined,
      notificationSettings,
    };

    setCurrentSession(session);
    setSessions(prev => [session, ...prev]);
    setNewHabitName('');
    setPredictedMood(null);
  };

  const completeSpeedrun = () => {
    if (!currentSession) return;

    const endTime = new Date();
    const duration = endTime.getTime() - currentSession.startTime.getTime();

    const updatedSession = {
      ...currentSession,
      endTime,
      duration,
      completed: true,
    };

    setCurrentSession(updatedSession);
    setSessions(prev => prev.map(s => s.id === currentSession.id ? updatedSession : s));
    
    // 結果気分入力モーダルを表示
    setShowMoodInput(true);
  };

  const saveActualMood = (mood: number) => {
    if (!currentSession) return;

    const updatedSession = {
      ...currentSession,
      actualMood: mood,
    };

    setCurrentSession(updatedSession);
    setSessions(prev => prev.map(s => s.id === currentSession.id ? updatedSession : s));
    setShowMoodInput(false);
  };

  const formatTime = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleToggleCreator = () => {
    console.log('習慣チェーンボタンがクリックされました');
    console.log('現在のshowChainCreator:', showChainCreator);
    
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0.3,
        duration: 150,
        useNativeDriver: false,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: false,
      }),
    ]).start();

    setShowChainCreator(!showChainCreator);
    console.log('showChainCreatorを変更しました:', !showChainCreator);
  };

  const addChainHabit = () => {
    if (newChainHabit.trim()) {
      setChainHabits(prev => [...prev, newChainHabit.trim()]);
      setNewChainHabit('');
    }
  };

  const removeChainHabit = (index: number) => {
    setChainHabits(prev => prev.filter((_, i) => i !== index));
  };

  const saveChain = () => {
    if (chainHabits.length > 0) {
      // 習慣チェーンを保存
      console.log('習慣チェーンを保存:', chainHabits);
      setChainHabits([]);
      setShowChainCreator(false);
    }
  };

  if (showChainCreator) {
    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>If-Then 習慣チェーン</Text>
            <TouchableOpacity
              style={styles.backButton}
              onPress={handleToggleCreator}
              activeOpacity={0.7}
            >
              <Ionicons name="arrow-back" size={24} color="#ffffff" />
              <Text style={styles.backButtonText}>戻る</Text>
            </TouchableOpacity>
          </View>
        </View>
        {/* 習慣チェーン作成フォーム */}
        <View style={styles.chainCreatorForm}>
          <Text style={styles.chainCreatorTitle}>If-Then 習慣チェーン</Text>
          <Text style={styles.chainCreatorSubtitle}>
            連続して実行したい習慣を順番に追加してください
          </Text>
          
          {/* 新しい習慣追加 */}
          <View style={styles.addHabitContainer}>
            <TextInput
              style={styles.chainHabitInput}
              placeholder="習慣名を入力..."
              placeholderTextColor="#666666"
              value={newChainHabit}
              onChangeText={setNewChainHabit}
            />
            <TouchableOpacity
              style={[
                styles.addHabitButton,
                !newChainHabit.trim() && styles.disabledButton
              ]}
              onPress={addChainHabit}
              disabled={!newChainHabit.trim()}
              activeOpacity={0.8}
            >
              <Ionicons name="add" size={20} color="#ffffff" />
            </TouchableOpacity>
          </View>

          {/* 習慣リスト */}
          {chainHabits.length > 0 && (
            <View style={styles.chainHabitsList}>
              <Text style={styles.chainHabitsTitle}>習慣チェーン:</Text>
              {chainHabits.map((habit, index) => (
                <View key={index} style={styles.chainHabitItem}>
                  <View style={styles.chainHabitNumber}>
                    <Text style={styles.chainHabitNumberText}>{index + 1}</Text>
                  </View>
                  <Text style={styles.chainHabitText}>{habit}</Text>
                  <TouchableOpacity
                    style={styles.removeHabitButton}
                    onPress={() => removeChainHabit(index)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="close" size={16} color="#ff6b6b" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}

          {/* 保存ボタン */}
          <TouchableOpacity
            style={[
              styles.saveChainButton,
              chainHabits.length === 0 && styles.disabledButton
            ]}
            onPress={saveChain}
            disabled={chainHabits.length === 0}
            activeOpacity={0.8}
          >
            <Ionicons name="save" size={20} color="#ffffff" />
            <Text style={styles.saveChainButtonText}>習慣チェーンを保存</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* ヘッダー */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.title}>習慣スピードラン</Text>
          <TouchableOpacity
            style={styles.chainButton}
            onPress={handleToggleCreator}
            activeOpacity={0.8}
          >
            <Ionicons name="link" size={20} color="#ffffff" />
            <Text style={styles.chainButtonText}>習慣チェーン</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 新しいスピードラン */}
      <View style={styles.newSpeedrunCard}>
        <Text style={styles.cardTitle}>新しいスピードラン</Text>
        
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.habitInput}
            placeholder="習慣名を入力..."
            placeholderTextColor="#666666"
            value={newHabitName}
            onChangeText={setNewHabitName}
          />
        </View>

        {/* 予測気分 (1-10) */}
        <View style={styles.moodSection}>
          <Text style={styles.moodLabel}>予測気分 (1-10)</Text>
          <View style={styles.moodContainer}>
            {Array.from({ length: 10 }, (_, i) => i + 1).map((moodValue) => (
              <TouchableOpacity
                key={moodValue}
                style={[
                  styles.moodButton,
                  predictedMood === moodValue && styles.selectedMoodButton
                ]}
                onPress={() => setPredictedMood(moodValue)}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.moodButtonText,
                  predictedMood === moodValue && styles.selectedMoodButtonText
                ]}>
                  {moodValue}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.moodDescription}>
            1: 最悪 → 10: 最高
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.startButton,
            !newHabitName.trim() && styles.disabledButton
          ]}
          onPress={startSpeedrun}
          disabled={!newHabitName.trim()}
          activeOpacity={0.8}
        >
          <Ionicons name="play" size={20} color="#ffffff" />
          <Text style={styles.startButtonText}>開始</Text>
        </TouchableOpacity>
      </View>

      {/* 現在のセッション */}
      {currentSession && !currentSession.completed && (
        <View style={styles.currentSessionCard}>
          <Text style={styles.cardTitle}>実行中: {currentSession.habitName}</Text>
          <Text style={styles.timerText}>{formatTime(elapsedTime)}</Text>
          <TouchableOpacity
            style={styles.completeButton}
            onPress={completeSpeedrun}
            activeOpacity={0.8}
          >
            <Ionicons name="checkmark" size={20} color="#ffffff" />
            <Text style={styles.completeButtonText}>完了</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* 過去のセッション */}
      {sessions.length > 0 && (
        <View style={styles.historyCard}>
          <Text style={styles.historyTitle}>過去のスピードラン</Text>
          {sessions.slice(0, 5).map((session) => (
            <View key={session.id} style={styles.historyItem}>
              <View style={styles.historyItemContent}>
                <Text style={styles.historyItemName}>{session.habitName}</Text>
                <Text style={styles.historyItemTime}>
                  {session.duration ? formatTime(session.duration) : '--:--'}
                </Text>
                <Text style={styles.historyItemStatus}>完了</Text>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* 結果気分入力モーダル */}
      {showMoodInput && currentSession && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>結果気分を入力</Text>
            <Text style={styles.modalSubtitle}>
              「{currentSession.habitName}」を実行した後の気分は？
            </Text>
            <View style={styles.moodContainer}>
              {Array.from({ length: 10 }, (_, i) => i + 1).map((moodValue) => (
                <TouchableOpacity
                  key={moodValue}
                  style={styles.moodButton}
                  onPress={() => saveActualMood(moodValue)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.moodButtonText}>
                    {moodValue}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.moodDescription}>
              1: 最悪 → 10: 最高
            </Text>
            {currentSession.predictedMood && (
              <Text style={styles.predictedMoodText}>
                予測気分: {currentSession.predictedMood}
              </Text>
            )}
          </View>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  header: {
    backgroundColor: '#1a1a1a',
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    fontFamily: 'Orbitron',
  },
  chainButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#00ffff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  chainButtonText: {
    color: '#000000',
    fontWeight: 'bold',
    marginLeft: 6,
    fontSize: 12,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333333',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  backButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    marginLeft: 6,
    fontSize: 12,
  },
  newSpeedrunCard: {
    backgroundColor: '#1a1a1a',
    margin: 20,
    padding: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#333333',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 15,
  },
  inputContainer: {
    marginBottom: 20,
  },
  habitInput: {
    backgroundColor: '#2a2a2a',
    borderWidth: 1,
    borderColor: '#444444',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    color: '#ffffff',
  },
  moodSection: {
    marginBottom: 20,
  },
  moodLabel: {
    fontSize: 16,
    color: '#ffffff',
    marginBottom: 10,
    fontWeight: '600',
  },
  moodContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  moodButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2a2a2a',
    borderWidth: 1,
    borderColor: '#444444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedMoodButton: {
    backgroundColor: '#00ffff',
    borderColor: '#00ffff',
  },
  moodButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  selectedMoodButtonText: {
    color: '#000000',
  },
  moodDescription: {
    fontSize: 12,
    color: '#888888',
    textAlign: 'center',
  },
  startButton: {
    backgroundColor: '#00ff88',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  disabledButton: {
    backgroundColor: '#444444',
  },
  startButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  currentSessionCard: {
    backgroundColor: '#1a1a1a',
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#00ff88',
  },
  timerText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#00ff88',
    textAlign: 'center',
    marginVertical: 20,
    fontFamily: 'Orbitron',
  },
  completeButton: {
    backgroundColor: '#ff6b6b',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 10,
  },
  completeButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  historyCard: {
    backgroundColor: '#1a1a1a',
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#333333',
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 15,
  },
  historyItem: {
    backgroundColor: '#2a2a2a',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  historyItemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyItemName: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  historyItemTime: {
    color: '#00ffff',
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 10,
  },
  historyItemStatus: {
    color: '#00ff88',
    fontSize: 14,
    fontWeight: 'bold',
  },
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: '#1a1a1a',
    padding: 30,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#333333',
    width: '80%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 10,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.8,
    marginBottom: 20,
    textAlign: 'center',
  },
  predictedMoodText: {
    fontSize: 14,
    color: '#ff6b6b',
    marginTop: 12,
    fontWeight: 'bold',
  },
  chainCreatorPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  placeholderText: {
    fontSize: 24,
    color: '#ffffff',
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  placeholderSubtext: {
    fontSize: 16,
    color: '#ffffff',
    opacity: 0.7,
    textAlign: 'center',
  },
  // 習慣チェーン作成のスタイル
  chainCreatorForm: {
    flex: 1,
    padding: 20,
  },
  chainCreatorTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 10,
  },
  chainCreatorSubtitle: {
    fontSize: 16,
    color: '#ffffff',
    opacity: 0.8,
    textAlign: 'center',
    marginBottom: 30,
  },
  addHabitContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  chainHabitInput: {
    flex: 1,
    backgroundColor: '#2a2a2a',
    borderWidth: 1,
    borderColor: '#444444',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    color: '#ffffff',
    marginRight: 10,
  },
  addHabitButton: {
    backgroundColor: '#00ffff',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chainHabitsList: {
    marginBottom: 30,
  },
  chainHabitsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 15,
  },
  chainHabitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  chainHabitNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#00ffff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  chainHabitNumberText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  chainHabitText: {
    flex: 1,
    fontSize: 16,
    color: '#ffffff',
  },
  removeHabitButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 107, 107, 0.2)',
  },
  saveChainButton: {
    backgroundColor: '#00ff88',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 10,
  },
  saveChainButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});