import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Animated,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { helpContent, habitTechniques, HabitTechnique } from '../data/helpContent';

interface HelpModalProps {
  visible: boolean;
  onClose: () => void;
  helpId?: string;
  showTechniques?: boolean;
}

export const HelpModal: React.FC<HelpModalProps> = ({
  visible,
  onClose,
  helpId,
  showTechniques = false,
}) => {
  const [activeTab, setActiveTab] = useState<'friendly' | 'academic'>('friendly');
  const [selectedCategory, setSelectedCategory] = useState<HabitTechnique['category'] | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const helpItem = helpId ? helpContent.find(item => item.id === helpId) : null;
  
  const filteredTechniques = selectedCategory === 'all' 
    ? habitTechniques 
    : habitTechniques.filter(technique => technique.category === selectedCategory);

  const categories: Array<{ key: HabitTechnique['category'] | 'all', label: string }> = [
    { key: 'all', label: 'すべて' },
    { key: 'trigger', label: 'トリガー' },
    { key: 'reward', label: 'ご褒美' },
    { key: 'environment', label: '環境' },
    { key: 'planning', label: '計画' },
    { key: 'tracking', label: '記録' },
  ];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        {/* ヘッダー */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={onClose}
            activeOpacity={0.7}
          >
            <Ionicons name="close" size={24} color="#ffffff" />
          </TouchableOpacity>
          <Text style={styles.title}>
            {showTechniques ? '習慣設定テクニック集' : 'ヘルプ'}
          </Text>
          <View style={styles.placeholder} />
        </View>

        {showTechniques ? (
          /* テクニック集 */
          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {/* カテゴリフィルター */}
            <View style={styles.categoryFilter}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {categories.map((category) => (
                  <TouchableOpacity
                    key={category.key}
                    style={[
                      styles.categoryButton,
                      selectedCategory === category.key && styles.selectedCategoryButton
                    ]}
                    onPress={() => setSelectedCategory(category.key)}
                    activeOpacity={0.7}
                  >
                    <Text style={[
                      styles.categoryButtonText,
                      selectedCategory === category.key && styles.selectedCategoryButtonText
                    ]}>
                      {category.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* テクニック一覧 */}
            <View style={styles.techniquesList}>
              {filteredTechniques.map((technique) => (
                <View key={technique.id} style={styles.techniqueCard}>
                  <View style={styles.techniqueHeader}>
                    <Text style={styles.techniqueTitle}>{technique.title}</Text>
                    <View style={[
                      styles.categoryTag,
                      { backgroundColor: getCategoryColor(technique.category) }
                    ]}>
                      <Text style={styles.categoryTagText}>
                        {getCategoryLabel(technique.category)}
                      </Text>
                    </View>
                  </View>
                  
                  <Text style={styles.techniqueDescription}>
                    {technique.description}
                  </Text>
                  
                  <View style={styles.exampleContainer}>
                    <Text style={styles.exampleLabel}>例:</Text>
                    <Text style={styles.exampleText}>{technique.example}</Text>
                  </View>
                  
                  {technique.theory && (
                    <View style={styles.theoryContainer}>
                      <Text style={styles.theoryLabel}>理論:</Text>
                      <Text style={styles.theoryText}>{technique.theory}</Text>
                    </View>
                  )}
                </View>
              ))}
            </View>
          </ScrollView>
        ) : helpItem ? (
          /* ヘルプ説明 */
          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            <View style={styles.helpCard}>
              <Text style={styles.helpTitle}>{helpItem.title}</Text>
              
              {/* タブ切り替え */}
              <View style={styles.tabContainer}>
                <TouchableOpacity
                  style={[
                    styles.tabButton,
                    activeTab === 'friendly' && styles.activeTabButton
                  ]}
                  onPress={() => setActiveTab('friendly')}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.tabButtonText,
                    activeTab === 'friendly' && styles.activeTabButtonText
                  ]}>
                    フレンドリー説明
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.tabButton,
                    activeTab === 'academic' && styles.activeTabButton
                  ]}
                  onPress={() => setActiveTab('academic')}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.tabButtonText,
                    activeTab === 'academic' && styles.activeTabButtonText
                  ]}>
                    学術説明
                  </Text>
                </TouchableOpacity>
              </View>
              
              {/* 説明内容 */}
              <View style={styles.descriptionContainer}>
                <Text style={styles.descriptionText}>
                  {activeTab === 'friendly' 
                    ? helpItem.friendlyDescription 
                    : helpItem.academicDescription
                  }
                </Text>
              </View>
            </View>
          </ScrollView>
        ) : null}
      </View>
    </Modal>
  );
};

// カテゴリの色を取得
const getCategoryColor = (category: HabitTechnique['category']) => {
  const colors = {
    trigger: '#00ffff',
    reward: '#00ff88',
    environment: '#ff6b6b',
    planning: '#ffaa00',
    tracking: '#aa88ff',
  };
  return colors[category] || '#00ffff';
};

// カテゴリのラベルを取得
const getCategoryLabel = (category: HabitTechnique['category']) => {
  const labels = {
    trigger: 'トリガー',
    reward: 'ご褒美',
    environment: '環境',
    planning: '計画',
    tracking: '記録',
  };
  return labels[category] || 'その他';
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 255, 255, 0.2)',
  },
  closeButton: {
    padding: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00ffff',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  // ヘルプ説明のスタイル
  helpCard: {
    backgroundColor: 'rgba(0, 255, 255, 0.05)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#00ffff',
    padding: 20,
  },
  helpTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00ffff',
    marginBottom: 20,
    textAlign: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 8,
    padding: 4,
    marginBottom: 20,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  activeTabButton: {
    backgroundColor: '#00ffff',
  },
  tabButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#ffffff',
  },
  activeTabButtonText: {
    color: '#000000',
  },
  descriptionContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: 8,
    padding: 16,
  },
  descriptionText: {
    fontSize: 16,
    color: '#ffffff',
    lineHeight: 24,
  },
  // テクニック集のスタイル
  categoryFilter: {
    marginBottom: 20,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: '#00ffff',
    marginRight: 8,
  },
  selectedCategoryButton: {
    backgroundColor: '#00ffff',
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#00ffff',
  },
  selectedCategoryButtonText: {
    color: '#000000',
  },
  techniquesList: {
    gap: 16,
  },
  techniqueCard: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 255, 0.2)',
  },
  techniqueHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  techniqueTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00ffff',
    flex: 1,
  },
  categoryTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryTagText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000000',
  },
  techniqueDescription: {
    fontSize: 16,
    color: '#ffffff',
    lineHeight: 22,
    marginBottom: 12,
  },
  exampleContainer: {
    backgroundColor: 'rgba(0, 255, 255, 0.1)',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  exampleLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#00ffff',
    marginBottom: 4,
  },
  exampleText: {
    fontSize: 14,
    color: '#ffffff',
    lineHeight: 20,
  },
  theoryContainer: {
    backgroundColor: 'rgba(255, 107, 107, 0.1)',
    borderRadius: 8,
    padding: 12,
  },
  theoryLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ff6b6b',
    marginBottom: 4,
  },
  theoryText: {
    fontSize: 14,
    color: '#ffffff',
    lineHeight: 20,
  },
});
