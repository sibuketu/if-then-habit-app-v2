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
import { applyDefaultNotificationSettings } from '../utils/notificationDefaults';
import { HelpModal } from './HelpModal';
import { CustomIfThenRules } from './CustomIfThenRules';
import { IrregularSetting } from '../types/habit';

type RecordType = 'simple' | 'score-attack' | 'time-attack';

interface HabitAction {
  id: string;
  name: string;
  targetTime: number; // in minutes
  details: string;
  recordType: RecordType;
  recordSettings?: {
    targetScore?: number;
    unit?: string;
  };
}

interface HabitChain {
  id: string;
  name: string;
  description: string;
  trigger: string;
  actions: HabitAction[];
  predictedMood?: number; // 予測気分 1-10
  notificationEnabled?: boolean; // 通知の有効/無効
  notificationTime?: string; // 通知時間
  irregularSettings: IrregularSetting[]; // イレギュラー対策
  createdAt: Date;
}

export const HabitChainCreator: React.FC = () => {
  const [chains, setChains] = useState<HabitChain[]>([]);
  const [isCreating, setisCreating] = useState(false);
  const [currentChain, setCurrentChain] = useState<Partial<HabitChain>>({
    name: '',
    description: '',
    trigger: '',
    actions: [],
    irregularSettings: [],
  });
  const [fadeAnim] = useState(new Animated.Value(1));
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [helpId, setHelpId] = useState<string | undefined>();
  const [showTechniques, setShowTechniques] = useState(false);

  const addAction = () => {
    const newAction: HabitAction = {
      id: Date.now().toString(),
      name: '',
      targetTime: 5,
      details: '',
      recordType: 'simple',
    };
    setCurrentChain(prev => ({
      ...prev,
      actions: [...(prev.actions || []), newAction],
    }));
  };

  const updateAction = (actionId: string, updates: Partial<HabitAction>) => {
    setCurrentChain(prev => ({
      ...prev,
      actions: prev.actions?.map(action =>
        action.id === actionId ? { ...action, ...updates } : action
      ),
    }));
  };

  const removeAction = (actionId: string) => {
    setCurrentChain(prev => ({
      ...prev,
      actions: prev.actions?.filter(action => action.id !== actionId),
    }));
  };

  const saveChain = () => {
    if (!currentChain.name || !currentChain.trigger || !currentChain.actions?.length) {
      return;
    }

    const newChain: HabitChain = {
      id: Date.now().toString(),
      name: currentChain.name,
      description: currentChain.description || '',
      trigger: currentChain.trigger,
      actions: currentChain.actions,
      createdAt: new Date(),
    };

    setChains(prev => [newChain, ...prev]);
    setCurrentChain({
      name: '',
      description: '',
      trigger: '',
      actions: [],
    });
    setisCreating(false);

    // 保存アニメーション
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
  };

  const startCreating = () => {
    setisCreating(true);
    setCurrentChain({
      name: '',
      description: '',
      trigger: '',
      actions: [],
      irregularSettings: [],
    });
  };

  const showHelp = (helpId: string) => {
    setHelpId(helpId);
    setShowTechniques(false);
    setShowHelpModal(true);
  };

  const showTechniquesModal = () => {
    setHelpId(undefined);
    setShowTechniques(true);
    setShowHelpModal(true);
  };

  if (!isCreating && chains.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyEmoji}>🔗</Text>
        <Text style={styles.emptyTitle}>習慣チェーンを作成</Text>
        <Text style={styles.emptyDescription}>
          If-Then Planningで習慣を連鎖させよう
        </Text>
        <TouchableOpacity
          style={styles.createButton}
          onPress={startCreating}
          activeOpacity={0.8}
        >
          <Ionicons name="add-circle" size={24} color="#ffffff" />
          <Text style={styles.createButtonText}>新しいチェーンを作成</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!isCreating) {
    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>習慣チェーン一覧</Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={startCreating}
            activeOpacity={0.8}
          >
            <Ionicons name="add" size={24} color="#ffffff" />
          </TouchableOpacity>
        </View>

        <View style={styles.chainsList}>
          {chains.map((chain) => (
            <View key={chain.id} style={styles.chainCard}>
              <View style={styles.chainHeader}>
                <Text style={styles.chainName}>{chain.name}</Text>
                <Text style={styles.chainDate}>
                  {chain.createdAt.toLocaleDateString()}
                </Text>
              </View>
              
              <View style={styles.chainContent}>
                <View style={styles.chainRow}>
                  <Text style={styles.chainLabel}>If:</Text>
                  <Text style={styles.chainValue}>{chain.trigger}</Text>
                </View>
                <View style={styles.chainRow}>
                  <Text style={styles.chainLabel}>Then:</Text>
                  <Text style={styles.chainValue}>
                    {chain.actions.map(a => a.name).join(' → ')}
                  </Text>
                </View>
                {chain.description && (
                  <Text style={styles.chainDescription}>{chain.description}</Text>
                )}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>新しい習慣チェーンを作成</Text>
      </View>

      <Animated.View style={[styles.formContainer, { opacity: fadeAnim }]}>
        {/* チェーン名 */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>チェーン名</Text>
          <TextInput
            style={styles.input}
            value={currentChain.name}
            onChangeText={(text) => setCurrentChain(prev => ({ ...prev, name: text }))}
            placeholder="例: 朝のルーティン"
            placeholderTextColor="#00ffff"
          />
        </View>

        {/* If トリガー */}
        <View style={styles.inputGroup}>
          <View style={styles.inputLabelContainer}>
            <Text style={styles.inputLabel}>If (トリガー条件)</Text>
            <TouchableOpacity
              style={styles.helpButton}
              onPress={() => showHelp('if-then')}
              activeOpacity={0.7}
            >
              <Ionicons name="bulb" size={20} color="#00ffff" />
            </TouchableOpacity>
          </View>
          <TextInput
            style={styles.input}
            value={currentChain.trigger}
            onChangeText={(text) => setCurrentChain(prev => ({ ...prev, trigger: text }))}
            placeholder="例: 朝7時に目覚ましが鳴ったら"
            placeholderTextColor="#00ffff"
          />
        </View>

        {/* 説明 */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>説明 (任意)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={currentChain.description}
            onChangeText={(text) => setCurrentChain(prev => ({ ...prev, description: text }))}
            placeholder="この習慣チェーンの目的や効果を説明..."
            placeholderTextColor="#00ffff"
            multiline
            textAlignVertical="top"
          />
        </View>

        {/* 予測気分 */}
        <View style={styles.inputGroup}>
          <View style={styles.inputLabelContainer}>
            <Text style={styles.inputLabel}>予測気分 (1-10)</Text>
            <TouchableOpacity
              style={styles.helpButton}
              onPress={() => showHelp('mood-tracking')}
              activeOpacity={0.7}
            >
              <Ionicons name="bulb" size={20} color="#00ffff" />
            </TouchableOpacity>
          </View>
          <Text style={styles.inputSubLabel}>
            この習慣を実行する前のあなたの気分は？
          </Text>
          <View style={styles.moodContainer}>
            {Array.from({ length: 10 }, (_, i) => i + 1).map((moodValue) => (
              <TouchableOpacity
                key={moodValue}
                style={[
                  styles.moodButton,
                  currentChain.predictedMood === moodValue && styles.selectedMoodButton
                ]}
                onPress={() => setCurrentChain(prev => ({ ...prev, predictedMood: moodValue }))}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.moodButtonText,
                  currentChain.predictedMood === moodValue && styles.selectedMoodButtonText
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

        {/* 通知設定 */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>通知設定</Text>
          <View style={styles.notificationContainer}>
            <View style={styles.notificationRow}>
              <Text style={styles.notificationLabel}>通知を有効にする</Text>
              <TouchableOpacity
                style={[
                  styles.toggleButton,
                  currentChain.notificationEnabled && styles.toggleButtonActive
                ]}
                onPress={() => setCurrentChain(prev => ({ 
                  ...prev, 
                  notificationEnabled: !prev.notificationEnabled 
                }))}
                activeOpacity={0.7}
              >
                <View style={[
                  styles.toggleThumb,
                  currentChain.notificationEnabled && styles.toggleThumbActive
                ]} />
              </TouchableOpacity>
            </View>
            
            {currentChain.notificationEnabled && (
              <View style={styles.notificationDetails}>
                <View style={styles.notificationRow}>
                  <Text style={styles.notificationLabel}>通知時間</Text>
                  <TextInput
                    style={styles.timeInput}
                    value={currentChain.notificationTime || '09:00'}
                    onChangeText={(text) => setCurrentChain(prev => ({ 
                      ...prev, 
                      notificationTime: text 
                    }))}
                    placeholder="09:00"
                    placeholderTextColor="#00ffff"
                  />
                </View>
                <Text style={styles.notificationDescription}>
                  習慣スピードラン: デフォルト通知ON | 日記: デフォルト通知OFF
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* テクニック集アクセス */}
        <View style={styles.techniquesSection}>
          <TouchableOpacity
            style={styles.techniquesButton}
            onPress={showTechniquesModal}
            activeOpacity={0.8}
          >
            <Ionicons name="library" size={20} color="#ffffff" />
            <Text style={styles.techniquesButtonText}>習慣設定テクニック集</Text>
            <Ionicons name="chevron-forward" size={16} color="#ffffff" />
          </TouchableOpacity>
        </View>

        {/* カスタムイフゼンルール */}
        <CustomIfThenRules
          irregularSettings={currentChain.irregularSettings || []}
          onSettingsChange={(settings) => setCurrentChain(prev => ({ ...prev, irregularSettings: settings }))}
        />

        {/* アクション追加ボタン */}
        <View style={styles.addActionContainer}>
          <TouchableOpacity
            style={styles.addActionButton}
            onPress={addAction}
            activeOpacity={0.8}
          >
            <Ionicons name="add-circle" size={24} color="#ffffff" />
            <Text style={styles.addActionText}>アクションを追加</Text>
          </TouchableOpacity>
        </View>

        {/* アクション一覧 */}
        <View style={styles.actionsList}>
          {currentChain.actions?.map((action, index) => (
            <View key={action.id} style={styles.actionCard}>
              <View style={styles.actionHeader}>
                <Text style={styles.actionTitle}>アクション {index + 1}</Text>
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => removeAction(action.id)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="trash" size={20} color="#ff6b6b" />
                </TouchableOpacity>
              </View>

              <View style={styles.actionForm}>
                <View style={styles.actionRow}>
                  <View style={styles.actionInputGroup}>
                    <Text style={styles.actionLabel}>アクション名</Text>
                    <TextInput
                      style={styles.actionInput}
                      value={action.name}
                      onChangeText={(text) => updateAction(action.id, { name: text })}
                      placeholder="例: 歯磨き"
                      placeholderTextColor="#00ffff"
                    />
                  </View>
                  
                  <View style={styles.actionInputGroup}>
                    <Text style={styles.actionLabel}>記録タイプ</Text>
                    <View style={styles.recordTypeContainer}>
                      {(['simple', 'score-attack', 'time-attack'] as const).map((type) => (
                        <TouchableOpacity
                          key={type}
                          style={[
                            styles.recordTypeButton,
                            action.recordType === type && styles.selectedRecordTypeButton
                          ]}
                          onPress={() => updateAction(action.id, { recordType: type })}
                          activeOpacity={0.7}
                        >
                          <Text style={[
                            styles.recordTypeText,
                            action.recordType === type && styles.selectedRecordTypeText
                          ]}>
                            {type === 'simple' ? '基本' : type === 'score-attack' ? 'スコア' : 'タイム'}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                  
                  <View style={styles.actionInputGroup}>
                    <Text style={styles.actionLabel}>目標時間 (分)</Text>
                    <TextInput
                      style={styles.actionInput}
                      value={action.targetTime.toString()}
                      onChangeText={(text) => updateAction(action.id, { targetTime: parseInt(text) || 5 })}
                      keyboardType="numeric"
                      placeholder="5"
                      placeholderTextColor="#00ffff"
                    />
                  </View>
                </View>

                {/* スコアアタック設定 */}
                {action.recordType === 'score-attack' && (
                  <View style={styles.scoreSettings}>
                    <View style={styles.actionInputGroup}>
                      <Text style={styles.actionLabel}>目標スコア</Text>
                      <TextInput
                        style={styles.actionInput}
                        value={action.recordSettings?.targetScore?.toString() || '10'}
                        onChangeText={(text) => updateAction(action.id, { 
                          recordSettings: { 
                            ...action.recordSettings, 
                            targetScore: parseInt(text) || 10 
                          } 
                        })}
                        keyboardType="numeric"
                        placeholder="10"
                        placeholderTextColor="#00ffff"
                      />
                    </View>
                    <View style={styles.actionInputGroup}>
                      <Text style={styles.actionLabel}>単位</Text>
                      <TextInput
                        style={styles.actionInput}
                        value={action.recordSettings?.unit || '回'}
                        onChangeText={(text) => updateAction(action.id, { 
                          recordSettings: { 
                            ...action.recordSettings, 
                            unit: text 
                          } 
                        })}
                        placeholder="例: 回、分、ページ"
                        placeholderTextColor="#00ffff"
                      />
                    </View>
                  </View>
                )}

                <View style={styles.actionInputGroup}>
                  <Text style={styles.actionLabel}>詳細 (任意)</Text>
                  <TextInput
                    style={[styles.actionInput, styles.textArea]}
                    value={action.details}
                    onChangeText={(text) => updateAction(action.id, { details: text })}
                    placeholder="このアクションの詳細や注意点..."
                    placeholderTextColor="#00ffff"
                    multiline
                    textAlignVertical="top"
                  />
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* 保存ボタン */}
        <View style={styles.saveContainer}>
          <TouchableOpacity
            style={[
              styles.saveButton,
              (!currentChain.name || !currentChain.trigger || !currentChain.actions?.length) && styles.disabledButton
            ]}
            onPress={saveChain}
            disabled={!currentChain.name || !currentChain.trigger || !currentChain.actions?.length}
            activeOpacity={0.8}
          >
            <Ionicons name="save" size={24} color="#ffffff" />
            <Text style={styles.saveButtonText}>保存</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* ヘルプモーダル */}
      <HelpModal
        visible={showHelpModal}
        onClose={() => setShowHelpModal(false)}
        helpId={helpId}
        showTechniques={showTechniques}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(0, 255, 255, 0.1)',
    borderBottomWidth: 2,
    borderBottomColor: '#00ffff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00ffff',
  },
  addButton: {
    backgroundColor: '#00ffff',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyEmoji: {
    fontSize: 80,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00ffff',
    marginBottom: 12,
  },
  emptyDescription: {
    fontSize: 16,
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 30,
    opacity: 0.8,
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#00ffff',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 12,
  },
  createButtonText: {
    color: '#000000',
    fontWeight: 'bold',
    fontSize: 18,
    marginLeft: 8,
  },
  formContainer: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00ffff',
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderWidth: 1,
    borderColor: '#00ffff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#ffffff',
    fontSize: 16,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  addActionContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  addActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ff6b6b',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  addActionText: {
    color: '#ffffff',
    fontWeight: 'bold',
    marginLeft: 8,
  },
  actionsList: {
    marginBottom: 20,
  },
  actionCard: {
    backgroundColor: 'rgba(0, 255, 255, 0.05)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#00ffff',
    padding: 16,
    marginBottom: 16,
  },
  actionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  actionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00ffff',
  },
  removeButton: {
    padding: 8,
  },
  actionForm: {
    gap: 16,
  },
  actionRow: {
    gap: 12,
  },
  actionInputGroup: {
    flex: 1,
  },
  actionLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#00ffff',
    marginBottom: 6,
  },
  actionInput: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderWidth: 1,
    borderColor: '#00ffff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    color: '#ffffff',
    fontSize: 14,
  },
  recordTypeContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  recordTypeButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderWidth: 1,
    borderColor: '#00ffff',
    alignItems: 'center',
  },
  selectedRecordTypeButton: {
    backgroundColor: '#00ffff',
  },
  recordTypeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#00ffff',
  },
  selectedRecordTypeText: {
    color: '#000000',
  },
  scoreSettings: {
    flexDirection: 'row',
    gap: 12,
  },
  saveContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#00ffff',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
  },
  disabledButton: {
    backgroundColor: 'rgba(0, 255, 255, 0.3)',
  },
  saveButtonText: {
    color: '#000000',
    fontWeight: 'bold',
    fontSize: 18,
    marginLeft: 8,
  },
  chainsList: {
    padding: 20,
  },
  chainCard: {
    backgroundColor: 'rgba(0, 255, 255, 0.05)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#00ffff',
    padding: 16,
    marginBottom: 16,
  },
  chainHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  chainName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00ffff',
  },
  chainDate: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.6,
  },
  chainContent: {
    gap: 8,
  },
  chainRow: {
    flexDirection: 'row',
  },
  chainLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#00ffff',
    width: 40,
  },
  chainValue: {
    fontSize: 14,
    color: '#ffffff',
    flex: 1,
  },
  chainDescription: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.8,
    marginTop: 8,
    fontStyle: 'italic',
  },
  // 予測気分のスタイル
  inputSubLabel: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.8,
    marginBottom: 12,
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
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderWidth: 1,
    borderColor: '#00ffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedMoodButton: {
    backgroundColor: '#00ffff',
  },
  moodButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00ffff',
  },
  selectedMoodButtonText: {
    color: '#000000',
  },
  moodDescription: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.6,
    textAlign: 'center',
  },
  // 通知設定のスタイル
  notificationContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: 8,
    padding: 12,
  },
  notificationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  notificationLabel: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: '500',
  },
  toggleButton: {
    width: 50,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    borderColor: '#00ffff',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleButtonActive: {
    backgroundColor: '#00ffff',
  },
  toggleThumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    alignSelf: 'flex-start',
  },
  toggleThumbActive: {
    alignSelf: 'flex-end',
  },
  notificationDetails: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 255, 255, 0.2)',
  },
  timeInput: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderWidth: 1,
    borderColor: '#00ffff',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    color: '#ffffff',
    fontSize: 14,
    width: 80,
    textAlign: 'center',
  },
  notificationDescription: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.7,
    marginTop: 8,
    textAlign: 'center',
  },
  // ヘルプシステムのスタイル
  inputLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  helpButton: {
    padding: 4,
  },
  techniquesSection: {
    marginTop: 20,
    marginBottom: 20,
  },
  techniquesButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#00ffff',
  },
  techniquesButtonText: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginLeft: 12,
  },
});