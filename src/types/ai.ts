// AI機能の課金モデルとプラン設計

export interface AIPlan {
  id: string;
  name: string;
  description: string;
  price: number; // 月額料金（円）
  features: string[];
  limits: {
    requestsPerMonth: number;
    tokensPerRequest: number;
    features: string[];
  };
  isPopular?: boolean;
  isFree?: boolean;
}

export interface AIUsage {
  userId: string;
  planId: string;
  currentMonth: string; // "YYYY-MM"
  usage: {
    requestsUsed: number;
    tokensUsed: number;
    featuresUsed: string[];
  };
  lastResetDate: string; // ISO date
}

export interface AIRequest {
  id: string;
  userId: string;
  type: 'habit-suggestion' | 'mood-analysis' | 'progress-insight' | 'custom';
  prompt: string;
  response?: string;
  tokensUsed: number;
  timestamp: string; // ISO date
  cost: number; // 円
}

export interface AISettings {
  enabled: boolean;
  planId: string;
  autoSuggestions: boolean;
  moodAnalysis: boolean;
  progressInsights: boolean;
  customPrompts: boolean;
}

// デフォルトのAIプラン
export const defaultAIPlans: AIPlan[] = [
  {
    id: 'free',
    name: 'フリープラン',
    description: '基本的なAI機能を無料で利用',
    price: 0,
    isFree: true,
    features: [
      '月10回の習慣提案',
      '基本的な気分分析',
      'シンプルな進捗インサイト',
    ],
    limits: {
      requestsPerMonth: 10,
      tokensPerRequest: 1000,
      features: ['habit-suggestion', 'mood-analysis'],
    },
  },
  {
    id: 'basic',
    name: 'ベーシックプラン',
    description: '日常的な習慣化をサポート',
    price: 980,
    features: [
      '月100回の習慣提案',
      '詳細な気分分析',
      '進捗インサイト',
      'カスタムプロンプト',
    ],
    limits: {
      requestsPerMonth: 100,
      tokensPerRequest: 2000,
      features: ['habit-suggestion', 'mood-analysis', 'progress-insight', 'custom'],
    },
  },
  {
    id: 'premium',
    name: 'プレミアムプラン',
    description: '本格的な習慣化をサポート',
    price: 1980,
    isPopular: true,
    features: [
      '無制限の習慣提案',
      '高度な気分分析',
      '詳細な進捗インサイト',
      'カスタムプロンプト',
      '優先サポート',
    ],
    limits: {
      requestsPerMonth: -1, // 無制限
      tokensPerRequest: 4000,
      features: ['habit-suggestion', 'mood-analysis', 'progress-insight', 'custom'],
    },
  },
  {
    id: 'enterprise',
    name: 'エンタープライズプラン',
    description: 'チームや組織での利用',
    price: 4980,
    features: [
      '無制限の全機能',
      'チーム管理',
      '詳細な分析レポート',
      'API アクセス',
      '専任サポート',
    ],
    limits: {
      requestsPerMonth: -1,
      tokensPerRequest: 8000,
      features: ['habit-suggestion', 'mood-analysis', 'progress-insight', 'custom'],
    },
  },
];

// AI機能の利用状況をチェック
export const checkAIUsage = (usage: AIUsage, plan: AIPlan): {
  canUse: boolean;
  remainingRequests: number;
  remainingTokens: number;
  message?: string;
} => {
  const { requestsUsed, tokensUsed } = usage.usage;
  
  // リクエスト数制限チェック
  if (plan.limits.requestsPerMonth !== -1 && requestsUsed >= plan.limits.requestsPerMonth) {
    return {
      canUse: false,
      remainingRequests: 0,
      remainingTokens: plan.limits.tokensPerRequest,
      message: '今月のリクエスト上限に達しました。プランをアップグレードするか、来月までお待ちください。',
    };
  }
  
  // トークン数制限チェック
  if (tokensUsed >= plan.limits.tokensPerRequest) {
    return {
      canUse: false,
      remainingRequests: plan.limits.requestsPerMonth - requestsUsed,
      remainingTokens: 0,
      message: 'リクエストあたりのトークン上限に達しました。',
    };
  }
  
  return {
    canUse: true,
    remainingRequests: plan.limits.requestsPerMonth === -1 ? -1 : plan.limits.requestsPerMonth - requestsUsed,
    remainingTokens: plan.limits.tokensPerRequest - tokensUsed,
  };
};

// AI機能のコスト計算
export const calculateAICost = (tokensUsed: number, plan: AIPlan): number => {
  // 基本的なコスト計算（実際のAPI料金に基づいて調整）
  const costPerToken = 0.001; // 1トークンあたり0.001円
  return Math.ceil(tokensUsed * costPerToken);
};

// プランの比較
export const comparePlans = (plan1: AIPlan, plan2: AIPlan) => {
  return {
    priceDifference: plan2.price - plan1.price,
    requestDifference: plan2.limits.requestsPerMonth - plan1.limits.requestsPerMonth,
    tokenDifference: plan2.limits.tokensPerRequest - plan1.limits.tokensPerRequest,
    featureDifference: plan2.limits.features.filter(f => !plan1.limits.features.includes(f)),
  };
};
