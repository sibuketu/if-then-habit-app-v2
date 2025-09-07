import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AIUsage, AIPlan, checkAIUsage } from '../types/ai';

interface AIUsageDisplayProps {
  usage: AIUsage;
  plan: AIPlan;
  onUpgrade?: () => void;
}

export const AIUsageDisplay: React.FC<AIUsageDisplayProps> = ({
  usage,
  plan,
  onUpgrade,
}) => {
  const usageStatus = checkAIUsage(usage, plan);
  const { requestsUsed } = usage.usage;
  const { remainingRequests, remainingTokens } = usageStatus;

  const getUsageColor = (used: number, total: number) => {
    if (total === -1) return '#00ff88'; // 無制限
    const percentage = (used / total) * 100;
    if (percentage >= 90) return '#ff6b6b';
    if (percentage >= 70) return '#ffaa00';
    return '#00ff88';
  };

  const getUsagePercentage = (used: number, total: number) => {
    if (total === -1) return 0; // 無制限の場合は0%
    return Math.min((used / total) * 100, 100);
  };

  const renderUsageBar = (used: number, total: number, label: string, color: string) => {
    const percentage = getUsagePercentage(used, total);
    const isUnlimited = total === -1;

    return (
      <View style={styles.usageItem}>
        <View style={styles.usageHeader}>
          <Text style={styles.usageLabel}>{label}</Text>
          <Text style={[styles.usageValue, { color }]}>
            {isUnlimited ? '無制限' : `${used}/${total}`}
          </Text>
        </View>
        {!isUnlimited && (
          <View style={styles.usageBarContainer}>
            <View style={styles.usageBar}>
              <Animated.View
                style={[
                  styles.usageBarFill,
                  {
                    width: `${percentage}%`,
                    backgroundColor: color,
                  },
                ]}
              />
            </View>
            <Text style={styles.usagePercentage}>{Math.round(percentage)}%</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Ionicons name="sparkles" size={20} color="#00ffff" />
          <Text style={styles.title}>AI機能の利用状況</Text>
        </View>
        <View style={styles.planBadge}>
          <Text style={styles.planBadgeText}>{plan.name}</Text>
        </View>
      </View>

      <View style={styles.usageContainer}>
        {renderUsageBar(
          requestsUsed,
          plan.limits.requestsPerMonth,
          'リクエスト数',
          getUsageColor(requestsUsed, plan.limits.requestsPerMonth)
        )}

        {renderUsageBar(
          usage.usage.tokensUsed,
          plan.limits.tokensPerRequest,
          'トークン数',
          getUsageColor(usage.usage.tokensUsed, plan.limits.tokensPerRequest)
        )}
      </View>

      {!usageStatus.canUse && (
        <View style={styles.warningContainer}>
          <Ionicons name="warning" size={20} color="#ff6b6b" />
          <Text style={styles.warningText}>{usageStatus.message}</Text>
        </View>
      )}

      <View style={styles.featuresContainer}>
        <Text style={styles.featuresTitle}>利用可能な機能</Text>
        <View style={styles.featuresList}>
          {plan.limits.features.map((feature, index) => {
            const featureLabels = {
              'habit-suggestion': '習慣提案',
              'mood-analysis': '気分分析',
              'progress-insight': '進捗インサイト',
              'custom': 'カスタムプロンプト',
            };
            return (
              <View key={index} style={styles.featureItem}>
                <Ionicons name="checkmark-circle" size={16} color="#00ff88" />
                <Text style={styles.featureText}>
                  {featureLabels[feature as keyof typeof featureLabels] || feature}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      {plan.id !== 'premium' && plan.id !== 'enterprise' && onUpgrade && (
        <TouchableOpacity
          style={styles.upgradeButton}
          onPress={onUpgrade}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-up" size={16} color="#ffffff" />
          <Text style={styles.upgradeButtonText}>プランをアップグレード</Text>
        </TouchableOpacity>
      )}

      <View style={styles.resetInfo}>
        <Ionicons name="refresh" size={14} color="#ffffff" />
        <Text style={styles.resetText}>
          利用状況は毎月1日にリセットされます
        </Text>
      </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00ffff',
    marginLeft: 8,
  },
  planBadge: {
    backgroundColor: 'rgba(0, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  planBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#00ffff',
  },
  usageContainer: {
    marginBottom: 20,
  },
  usageItem: {
    marginBottom: 16,
  },
  usageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  usageLabel: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: '500',
  },
  usageValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  usageBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  usageBar: {
    flex: 1,
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    marginRight: 8,
  },
  usageBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  usagePercentage: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: 'bold',
    minWidth: 30,
    textAlign: 'right',
  },
  warningContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 107, 107, 0.1)',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ff6b6b',
  },
  warningText: {
    fontSize: 14,
    color: '#ff6b6b',
    marginLeft: 8,
    flex: 1,
  },
  featuresContainer: {
    marginBottom: 20,
  },
  featuresTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 12,
  },
  featuresList: {
    gap: 8,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureText: {
    fontSize: 14,
    color: '#ffffff',
    marginLeft: 8,
  },
  upgradeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00ffff',
    borderRadius: 12,
    paddingVertical: 12,
    marginBottom: 16,
  },
  upgradeButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000000',
    marginLeft: 8,
  },
  resetInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetText: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.6,
    marginLeft: 4,
  },
});
