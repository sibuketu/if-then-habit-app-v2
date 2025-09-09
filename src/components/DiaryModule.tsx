import React, { useState } from 'react';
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

export const DiaryModule: React.FC = () => {
  const [diaryText, setDiaryText] = useState('');
  const [mood, setMood] = useState<number | null>(null);
  const [fadeAnim] = useState(new Animated.Value(1));
  const [savedDiaries, setSavedDiaries] = useState<Array<{
    id: string;
    date: string;
    mood: number;
    text: string;
  }>>([]);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  
  // 日記用の通知設定（デフォルトでOFF）
  const [notificationSettings] = useState(() => getDefaultNotificationSettings('diary'));

  const handleSaveDiary = () => {
    console.log('日記保存ボタンがクリックされました');
    console.log('diaryText:', diaryText);
    console.log('mood:', mood);
    
    if (!diaryText.trim() || mood === null) {
      console.log('保存条件を満たしていません');
      return; // 気分とテキストの両方が必要
    }

    // 日記保存ロジック
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0.5,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    // 新しい日記エントリを作成
    const newDiary = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('ja-JP'),
      mood: mood,
      text: diaryText.trim(),
    };

    // 日記を保存
    setSavedDiaries(prev => [newDiary, ...prev]);
    
    // 成功メッセージを表示
    setShowSuccessMessage(true);
    setTimeout(() => setShowSuccessMessage(false), 3000);

    // フォームをリセット
    setDiaryText('');
    setMood(null);
  };

  const renderMoodButtons = () => {
    return Array.from({ length: 10 }, (_, i) => i + 1).map((moodValue) => (
      <TouchableOpacity
        key={moodValue}
        style={[
          styles.moodButton,
          mood === moodValue && styles.selectedMoodButton
        ]}
        onPress={() => setMood(moodValue)}
        activeOpacity={0.7}
      >
        <Text style={[
          styles.moodButtonText,
          mood === moodValue && styles.selectedMoodButtonText
        ]}>
          {moodValue}
        </Text>
      </TouchableOpacity>
    ));
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* ヘッダー */}
      <View style={styles.header}>
        <Text style={styles.title}>日記</Text>
        <Text style={styles.subtitle}>今日の気分と出来事を記録しよう</Text>
      </View>

      {/* 気分選択 */}
      <View style={styles.moodSection}>
        <Text style={styles.sectionTitle}>今日の気分は？</Text>
        <View style={styles.moodContainer}>
          {renderMoodButtons()}
        </View>
        <View style={styles.moodLabels}>
          <Text style={styles.moodLabel}>😢</Text>
          <Text style={styles.moodLabel}>😊</Text>
        </View>
      </View>

      {/* 日記入力 */}
      <View style={styles.diarySection}>
        <Text style={styles.sectionTitle}>今日の出来事</Text>
        <TextInput
          style={styles.diaryInput}
          value={diaryText}
          onChangeText={setDiaryText}
          placeholder="今日あったこと、感じたことを書いてみよう..."
          placeholderTextColor="#00ff88"
          multiline
          textAlignVertical="top"
        />
      </View>

      {/* 保存ボタン */}
      <Animated.View style={[styles.saveSection, { opacity: fadeAnim }]}>
        <TouchableOpacity
          style={[
            styles.saveButton,
            (!diaryText.trim() || mood === null) && styles.disabledButton
          ]}
          onPress={handleSaveDiary}
          disabled={!diaryText.trim() || mood === null}
          activeOpacity={0.8}
        >
          <Ionicons name="save" size={24} color="#ffffff" />
          <Text style={styles.saveButtonText}>保存</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* 成功メッセージ */}
      {showSuccessMessage && (
        <View style={styles.successMessage}>
          <Ionicons name="checkmark-circle" size={24} color="#00ff88" />
          <Text style={styles.successText}>日記を保存しました！</Text>
        </View>
      )}

      {/* 過去の日記 */}
      {savedDiaries.length > 0 && (
        <View style={styles.diaryHistory}>
          <Text style={styles.historyTitle}>過去の日記</Text>
          {savedDiaries.slice(0, 3).map((diary) => (
            <View key={diary.id} style={styles.diaryItem}>
              <View style={styles.diaryItemHeader}>
                <Text style={styles.diaryDate}>{diary.date}</Text>
                <View style={styles.diaryMood}>
                  <Text style={styles.diaryMoodText}>気分: {diary.mood}/10</Text>
                </View>
              </View>
              <Text style={styles.diaryItemText} numberOfLines={2}>
                {diary.text}
              </Text>
            </View>
          ))}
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
    padding: 20,
    backgroundColor: 'rgba(0, 255, 136, 0.1)',
    borderBottomWidth: 2,
    borderBottomColor: '#00ff88',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#00ff88',
  },
  subtitle: {
    fontSize: 16,
    color: '#ffffff',
    opacity: 0.8,
    marginTop: 4,
  },
  moodSection: {
    margin: 20,
    backgroundColor: 'rgba(0, 255, 136, 0.05)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#00ff88',
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00ff88',
    marginBottom: 16,
  },
  moodContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  moodButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 2,
    borderColor: '#00ff88',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedMoodButton: {
    backgroundColor: '#00ff88',
  },
  moodButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00ff88',
  },
  selectedMoodButtonText: {
    color: '#000000',
  },
  moodLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  moodLabel: {
    fontSize: 20,
  },
  diarySection: {
    margin: 20,
    backgroundColor: 'rgba(0, 255, 136, 0.05)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#00ff88',
    padding: 20,
  },
  diaryInput: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderWidth: 1,
    borderColor: '#00ff88',
    borderRadius: 12,
    padding: 16,
    color: '#ffffff',
    fontSize: 16,
    minHeight: 120,
    textAlignVertical: 'top',
  },
  saveSection: {
    margin: 20,
    alignItems: 'center',
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#00ff88',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: '#00ff88',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  disabledButton: {
    backgroundColor: 'rgba(0, 255, 136, 0.3)',
  },
  saveButtonText: {
    color: '#000000',
    fontWeight: 'bold',
    fontSize: 18,
    marginLeft: 8,
  },
  // 成功メッセージと日記履歴のスタイル
  successMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 255, 136, 0.2)',
    padding: 15,
    margin: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#00ff88',
  },
  successText: {
    color: '#00ff88',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  diaryHistory: {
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
  diaryItem: {
    backgroundColor: '#2a2a2a',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  diaryItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  diaryDate: {
    color: '#00ff88',
    fontSize: 14,
    fontWeight: 'bold',
  },
  diaryMood: {
    backgroundColor: 'rgba(0, 255, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  diaryMoodText: {
    color: '#00ffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  diaryItemText: {
    color: '#ffffff',
    fontSize: 14,
    lineHeight: 20,
  },
});