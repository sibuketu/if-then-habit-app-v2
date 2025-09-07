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
import { IrregularSetting } from '../types/habit';

interface CustomIfThenRulesProps {
  irregularSettings: IrregularSetting[];
  onSettingsChange: (settings: IrregularSetting[]) => void;
}

export const CustomIfThenRules: React.FC<CustomIfThenRulesProps> = ({
  irregularSettings,
  onSettingsChange,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingSetting, setEditingSetting] = useState<IrregularSetting | null>(null);
  const [fadeAnim] = useState(new Animated.Value(1));

  const [newSetting, setNewSetting] = useState<Partial<IrregularSetting>>({
    condition: '',
    action: '',
    type: 'alternative',
    priority: 3,
    enabled: true,
  });

  const addIrregularSetting = () => {
    if (!newSetting.condition || !newSetting.action) return;

    const setting: IrregularSetting = {
      id: Date.now().toString(),
      condition: newSetting.condition,
      action: newSetting.action,
      type: newSetting.type || 'alternative',
      priority: newSetting.priority || 3,
      enabled: newSetting.enabled !== false,
    };

    onSettingsChange([...irregularSettings, setting]);
    setNewSetting({
      condition: '',
      action: '',
      type: 'alternative',
      priority: 3,
      enabled: true,
    });
    setShowAddForm(false);

    // アニメーション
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

  const updateIrregularSetting = (id: string, updates: Partial<IrregularSetting>) => {
    const updated = irregularSettings.map(setting =>
      setting.id === id ? { ...setting, ...updates } : setting
    );
    onSettingsChange(updated);
  };

  const deleteIrregularSetting = (id: string) => {
    const updated = irregularSettings.filter(setting => setting.id !== id);
    onSettingsChange(updated);
  };

  const toggleSettingEnabled = (id: string) => {
    updateIrregularSetting(id, { enabled: !irregularSettings.find(s => s.id === id)?.enabled });
  };

  const getTypeColor = (type: IrregularSetting['type']) => {
    const colors = {
      avoidance: '#ff6b6b',
      execution: '#00ff88',
      alternative: '#00ffff',
    };
    return colors[type] || '#00ffff';
  };

  const getTypeLabel = (type: IrregularSetting['type']) => {
    const labels = {
      avoidance: '回避型',
      execution: '実行型',
      alternative: '代替型',
    };
    return labels[type] || '代替型';
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>イレギュラー対策</Text>
        <Text style={styles.subtitle}>
          予期しない状況に対応するための代替行動を設定
        </Text>
      </View>

      {/* 既存の設定一覧 */}
      <Animated.View style={[styles.settingsList, { opacity: fadeAnim }]}>
        {irregularSettings.map((setting) => (
          <View key={setting.id} style={styles.settingCard}>
            <View style={styles.settingHeader}>
              <View style={styles.settingTypeContainer}>
                <View style={[
                  styles.typeIndicator,
                  { backgroundColor: getTypeColor(setting.type) }
                ]} />
                <Text style={styles.settingType}>{getTypeLabel(setting.type)}</Text>
                <View style={[
                  styles.priorityBadge,
                  { backgroundColor: setting.enabled ? '#00ff88' : '#ff6b6b' }
                ]}>
                  <Text style={styles.priorityText}>P{setting.priority}</Text>
                </View>
              </View>
              <View style={styles.settingActions}>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => setEditingSetting(setting)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="pencil" size={16} color="#00ffff" />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => toggleSettingEnabled(setting.id)}
                  activeOpacity={0.7}
                >
                  <Ionicons 
                    name={setting.enabled ? "eye" : "eye-off"} 
                    size={16} 
                    color={setting.enabled ? "#00ff88" : "#ff6b6b"} 
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => deleteIrregularSetting(setting.id)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="trash" size={16} color="#ff6b6b" />
                </TouchableOpacity>
              </View>
            </View>
            
            <View style={styles.settingContent}>
              <View style={styles.conditionContainer}>
                <Text style={styles.conditionLabel}>If:</Text>
                <Text style={styles.conditionText}>{setting.condition}</Text>
              </View>
              <View style={styles.actionContainer}>
                <Text style={styles.actionLabel}>Then:</Text>
                <Text style={styles.actionText}>{setting.action}</Text>
              </View>
            </View>
          </View>
        ))}
      </Animated.View>

      {/* 追加フォーム */}
      {showAddForm && (
        <View style={styles.addForm}>
          <Text style={styles.formTitle}>新しいイレギュラー対策を追加</Text>
          
          <View style={styles.formRow}>
            <Text style={styles.formLabel}>タイプ</Text>
            <View style={styles.typeSelector}>
              {(['avoidance', 'execution', 'alternative'] as const).map((type) => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.typeButton,
                    newSetting.type === type && styles.selectedTypeButton,
                    { borderColor: getTypeColor(type) }
                  ]}
                  onPress={() => setNewSetting(prev => ({ ...prev, type }))}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.typeButtonText,
                    newSetting.type === type && styles.selectedTypeButtonText,
                    { color: getTypeColor(type) }
                  ]}>
                    {getTypeLabel(type)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.formRow}>
            <Text style={styles.formLabel}>優先度</Text>
            <View style={styles.prioritySelector}>
              {[1, 2, 3, 4, 5].map((priority) => (
                <TouchableOpacity
                  key={priority}
                  style={[
                    styles.priorityButton,
                    newSetting.priority === priority && styles.selectedPriorityButton
                  ]}
                  onPress={() => setNewSetting(prev => ({ ...prev, priority }))}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.priorityButtonText,
                    newSetting.priority === priority && styles.selectedPriorityButtonText
                  ]}>
                    {priority}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.formRow}>
            <Text style={styles.formLabel}>If (条件)</Text>
            <TextInput
              style={styles.formInput}
              value={newSetting.condition}
              onChangeText={(text) => setNewSetting(prev => ({ ...prev, condition: text }))}
              placeholder="例: 急な残業が入ったら"
              placeholderTextColor="#00ffff"
              multiline
            />
          </View>

          <View style={styles.formRow}>
            <Text style={styles.formLabel}>Then (行動)</Text>
            <TextInput
              style={styles.formInput}
              value={newSetting.action}
              onChangeText={(text) => setNewSetting(prev => ({ ...prev, action: text }))}
              placeholder="例: 帰宅後、5分間のストレッチをする"
              placeholderTextColor="#00ffff"
              multiline
            />
          </View>

          <View style={styles.formActions}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setShowAddForm(false)}
              activeOpacity={0.7}
            >
              <Text style={styles.cancelButtonText}>キャンセル</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.addButton,
                (!newSetting.condition || !newSetting.action) && styles.disabledButton
              ]}
              onPress={addIrregularSetting}
              disabled={!newSetting.condition || !newSetting.action}
              activeOpacity={0.7}
            >
              <Text style={styles.addButtonText}>追加</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* 追加ボタン */}
      {!showAddForm && (
        <TouchableOpacity
          style={styles.addNewButton}
          onPress={() => setShowAddForm(true)}
          activeOpacity={0.8}
        >
          <Ionicons name="add-circle" size={24} color="#00ffff" />
          <Text style={styles.addNewButtonText}>イレギュラー対策を追加</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(0, 255, 255, 0.05)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#00ffff',
    padding: 20,
    margin: 20,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00ffff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.8,
  },
  settingsList: {
    gap: 12,
  },
  settingCard: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 255, 0.2)',
  },
  settingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  settingTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  typeIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  settingType: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  priorityBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#000000',
  },
  settingActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    padding: 4,
  },
  settingContent: {
    gap: 8,
  },
  conditionContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  conditionLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ff6b6b',
    width: 30,
  },
  conditionText: {
    fontSize: 14,
    color: '#ffffff',
    flex: 1,
    lineHeight: 20,
  },
  actionContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  actionLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#00ff88',
    width: 30,
  },
  actionText: {
    fontSize: 14,
    color: '#ffffff',
    flex: 1,
    lineHeight: 20,
  },
  addForm: {
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
  },
  formTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00ffff',
    marginBottom: 16,
    textAlign: 'center',
  },
  formRow: {
    marginBottom: 16,
  },
  formLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  typeSelector: {
    flexDirection: 'row',
    gap: 8,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
  selectedTypeButton: {
    backgroundColor: 'rgba(0, 255, 255, 0.2)',
  },
  typeButtonText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  selectedTypeButtonText: {
    color: '#000000',
  },
  prioritySelector: {
    flexDirection: 'row',
    gap: 8,
  },
  priorityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: '#00ffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedPriorityButton: {
    backgroundColor: '#00ffff',
  },
  priorityButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#00ffff',
  },
  selectedPriorityButtonText: {
    color: '#000000',
  },
  formInput: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderWidth: 1,
    borderColor: '#00ffff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    color: '#ffffff',
    fontSize: 14,
    minHeight: 40,
    textAlignVertical: 'top',
  },
  formActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: '#ffffff',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  addButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#00ffff',
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: 'rgba(0, 255, 255, 0.3)',
  },
  addButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000000',
  },
  addNewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#00ffff',
    borderStyle: 'dashed',
  },
  addNewButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00ffff',
    marginLeft: 8,
  },
});
