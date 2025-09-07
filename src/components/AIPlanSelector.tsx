import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AIPlan, defaultAIPlans, comparePlans } from '../types/ai';

interface AIPlanSelectorProps {
  visible: boolean;
  onClose: () => void;
  currentPlanId: string;
  onPlanSelect: (planId: string) => void;
}

export const AIPlanSelector: React.FC<AIPlanSelectorProps> = ({
  visible,
  onClose,
  currentPlanId,
  onPlanSelect,
}) => {
  const [selectedPlanId, setSelectedPlanId] = useState(currentPlanId);
  const [fadeAnim] = useState(new Animated.Value(1));

  const currentPlan = defaultAIPlans.find(plan => plan.id === currentPlanId);
  const selectedPlan = defaultAIPlans.find(plan => plan.id === selectedPlanId);

  const handlePlanSelect = () => {
    if (selectedPlanId !== currentPlanId) {
      onPlanSelect(selectedPlanId);
    }
    onClose();
  };

  const getPlanIcon = (planId: string) => {
    const icons = {
      free: 'gift',
      basic: 'star',
      premium: 'diamond',
      enterprise: 'business',
    };
    return icons[planId as keyof typeof icons] || 'star';
  };

  const getPlanColor = (planId: string) => {
    const colors = {
      free: '#00ff88',
      basic: '#00ffff',
      premium: '#ff6b6b',
      enterprise: '#ffaa00',
    };
    return colors[planId as keyof typeof colors] || '#00ffff';
  };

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
          <Text style={styles.title}>AIプランを選択</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* 現在のプラン情報 */}
          {currentPlan && (
            <View style={styles.currentPlanSection}>
              <Text style={styles.sectionTitle}>現在のプラン</Text>
              <View style={[
                styles.planCard,
                styles.currentPlanCard,
                { borderColor: getPlanColor(currentPlan.id) }
              ]}>
                <View style={styles.planHeader}>
                  <View style={styles.planIconContainer}>
                    <Ionicons 
                      name={getPlanIcon(currentPlan.id)} 
                      size={24} 
                      color={getPlanColor(currentPlan.id)} 
                    />
                  </View>
                  <View style={styles.planInfo}>
                    <Text style={styles.planName}>{currentPlan.name}</Text>
                    <Text style={styles.planDescription}>{currentPlan.description}</Text>
                  </View>
                  <View style={styles.currentBadge}>
                    <Text style={styles.currentBadgeText}>現在</Text>
                  </View>
                </View>
                <View style={styles.planPrice}>
                  <Text style={styles.priceText}>
                    {currentPlan.price === 0 ? '無料' : `¥${currentPlan.price.toLocaleString()}/月`}
                  </Text>
                </View>
              </View>
            </View>
          )}

          {/* プラン一覧 */}
          <View style={styles.plansSection}>
            <Text style={styles.sectionTitle}>利用可能なプラン</Text>
            {defaultAIPlans.map((plan) => (
              <TouchableOpacity
                key={plan.id}
                style={[
                  styles.planCard,
                  selectedPlanId === plan.id && styles.selectedPlanCard,
                  { borderColor: getPlanColor(plan.id) }
                ]}
                onPress={() => setSelectedPlanId(plan.id)}
                activeOpacity={0.7}
              >
                <View style={styles.planHeader}>
                  <View style={styles.planIconContainer}>
                    <Ionicons 
                      name={getPlanIcon(plan.id)} 
                      size={24} 
                      color={getPlanColor(plan.id)} 
                    />
                  </View>
                  <View style={styles.planInfo}>
                    <View style={styles.planNameContainer}>
                      <Text style={styles.planName}>{plan.name}</Text>
                      {plan.isPopular && (
                        <View style={styles.popularBadge}>
                          <Text style={styles.popularBadgeText}>人気</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.planDescription}>{plan.description}</Text>
                  </View>
                  {selectedPlanId === plan.id && (
                    <View style={styles.selectedBadge}>
                      <Ionicons name="checkmark-circle" size={20} color="#00ff88" />
                    </View>
                  )}
                </View>

                <View style={styles.planPrice}>
                  <Text style={styles.priceText}>
                    {plan.price === 0 ? '無料' : `¥${plan.price.toLocaleString()}/月`}
                  </Text>
                </View>

                <View style={styles.planFeatures}>
                  {plan.features.map((feature, index) => (
                    <View key={index} style={styles.featureItem}>
                      <Ionicons name="checkmark" size={16} color="#00ff88" />
                      <Text style={styles.featureText}>{feature}</Text>
                    </View>
                  ))}
                </View>

                <View style={styles.planLimits}>
                  <View style={styles.limitItem}>
                    <Text style={styles.limitLabel}>リクエスト数:</Text>
                    <Text style={styles.limitValue}>
                      {plan.limits.requestsPerMonth === -1 
                        ? '無制限' 
                        : `${plan.limits.requestsPerMonth}回/月`
                      }
                    </Text>
                  </View>
                  <View style={styles.limitItem}>
                    <Text style={styles.limitLabel}>トークン数:</Text>
                    <Text style={styles.limitValue}>
                      {plan.limits.tokensPerRequest.toLocaleString()}トークン/リクエスト
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* プラン比較 */}
          {currentPlan && selectedPlan && selectedPlanId !== currentPlanId && (
            <View style={styles.comparisonSection}>
              <Text style={styles.sectionTitle}>プラン比較</Text>
              <View style={styles.comparisonCard}>
                {(() => {
                  const comparison = comparePlans(currentPlan, selectedPlan);
                  return (
                    <View style={styles.comparisonContent}>
                      <View style={styles.comparisonItem}>
                        <Text style={styles.comparisonLabel}>料金差:</Text>
                        <Text style={[
                          styles.comparisonValue,
                          { color: comparison.priceDifference > 0 ? '#ff6b6b' : '#00ff88' }
                        ]}>
                          {comparison.priceDifference > 0 ? '+' : ''}¥{comparison.priceDifference.toLocaleString()}/月
                        </Text>
                      </View>
                      <View style={styles.comparisonItem}>
                        <Text style={styles.comparisonLabel}>リクエスト数差:</Text>
                        <Text style={[
                          styles.comparisonValue,
                          { color: comparison.requestDifference > 0 ? '#00ff88' : '#ff6b6b' }
                        ]}>
                          {comparison.requestDifference > 0 ? '+' : ''}
                          {comparison.requestDifference === -1 ? '無制限' : comparison.requestDifference}回/月
                        </Text>
                      </View>
                      {comparison.featureDifference.length > 0 && (
                        <View style={styles.comparisonItem}>
                          <Text style={styles.comparisonLabel}>新機能:</Text>
                          <Text style={styles.comparisonValue}>
                            {comparison.featureDifference.join(', ')}
                          </Text>
                        </View>
                      )}
                    </View>
                  );
                })()}
              </View>
            </View>
          )}
        </ScrollView>

        {/* フッター */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={[
              styles.selectButton,
              selectedPlanId === currentPlanId && styles.disabledButton
            ]}
            onPress={handlePlanSelect}
            disabled={selectedPlanId === currentPlanId}
            activeOpacity={0.8}
          >
            <Text style={[
              styles.selectButtonText,
              selectedPlanId === currentPlanId && styles.disabledButtonText
            ]}>
              {selectedPlanId === currentPlanId ? '現在のプラン' : 'プランを選択'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  currentPlanSection: {
    marginBottom: 32,
  },
  plansSection: {
    marginBottom: 32,
  },
  planCard: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 16,
    borderWidth: 2,
    padding: 20,
    marginBottom: 16,
  },
  currentPlanCard: {
    backgroundColor: 'rgba(0, 255, 255, 0.1)',
  },
  selectedPlanCard: {
    backgroundColor: 'rgba(0, 255, 255, 0.2)',
  },
  planHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  planIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  planInfo: {
    flex: 1,
  },
  planNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  planName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  planDescription: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.8,
  },
  currentBadge: {
    backgroundColor: '#00ff88',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  currentBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000000',
  },
  popularBadge: {
    backgroundColor: '#ff6b6b',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 8,
  },
  popularBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  selectedBadge: {
    marginLeft: 8,
  },
  planPrice: {
    marginBottom: 16,
  },
  priceText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00ffff',
  },
  planFeatures: {
    marginBottom: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureText: {
    fontSize: 14,
    color: '#ffffff',
    marginLeft: 8,
  },
  planLimits: {
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: 8,
    padding: 12,
  },
  limitItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  limitLabel: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.8,
  },
  limitValue: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#00ffff',
  },
  comparisonSection: {
    marginBottom: 32,
  },
  comparisonCard: {
    backgroundColor: 'rgba(0, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#00ffff',
  },
  comparisonContent: {
    gap: 8,
  },
  comparisonItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  comparisonLabel: {
    fontSize: 14,
    color: '#ffffff',
  },
  comparisonValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 255, 255, 0.2)',
  },
  selectButton: {
    backgroundColor: '#00ffff',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: 'rgba(0, 255, 255, 0.3)',
  },
  selectButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
  },
  disabledButtonText: {
    color: '#ffffff',
  },
});
