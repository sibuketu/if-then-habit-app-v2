import AsyncStorage from '@react-native-async-storage/async-storage';

// ストレージキーの定義
export const STORAGE_KEYS = {
  HABITS: 'habits',
  RECORDS: 'records',
  DIARY_ENTRIES: 'diary_entries',
  TIME_ATTACK_SESSIONS: 'time_attack_sessions',
  APP_SETTINGS: 'app_settings',
  AI_SETTINGS: 'ai_settings',
  AI_USAGE: 'ai_usage',
  HABIT_CHAINS: 'habit_chains',
  IRREGULAR_SETTINGS: 'irregular_settings',
} as const;

// 汎用ストレージユーティリティ
export class StorageManager {
  // データを保存
  static async setItem<T>(key: string, value: T): Promise<void> {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
    } catch (error) {
      console.error(`Failed to save ${key}:`, error);
      throw error;
    }
  }

  // データを読み込み
  static async getItem<T>(key: string): Promise<T | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error(`Failed to load ${key}:`, error);
      return null;
    }
  }

  // データを削除
  static async removeItem(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error(`Failed to remove ${key}:`, error);
      throw error;
    }
  }

  // 複数のキーを一度に取得
  static async getMultiple<T>(keys: string[]): Promise<Record<string, T | null>> {
    try {
      const values = await AsyncStorage.multiGet(keys);
      const result: Record<string, T | null> = {};
      
      values.forEach(([key, value]) => {
        result[key] = value != null ? JSON.parse(value) : null;
      });
      
      return result;
    } catch (error) {
      console.error('Failed to get multiple items:', error);
      return {};
    }
  }

  // 複数のキーを一度に保存
  static async setMultiple<T>(items: Record<string, T>): Promise<void> {
    try {
      const keyValuePairs = Object.entries(items).map(([key, value]) => [
        key,
        JSON.stringify(value)
      ]);
      await AsyncStorage.multiSet(keyValuePairs);
    } catch (error) {
      console.error('Failed to set multiple items:', error);
      throw error;
    }
  }

  // 全データをクリア
  static async clearAll(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Failed to clear all data:', error);
      throw error;
    }
  }

  // データのエクスポート
  static async exportData(): Promise<string> {
    try {
      const allKeys = Object.values(STORAGE_KEYS);
      const data = await this.getMultiple(allKeys);
      
      const exportData = {
        ...data,
        exportDate: new Date().toISOString(),
        version: '1.0.0',
      };
      
      return JSON.stringify(exportData, null, 2);
    } catch (error) {
      console.error('Failed to export data:', error);
      throw error;
    }
  }

  // データのインポート
  static async importData(jsonData: string): Promise<void> {
    try {
      const data = JSON.parse(jsonData);
      
      // バージョンチェック
      if (!data.version) {
        throw new Error('Invalid data format: missing version');
      }
      
      // データを保存
      const itemsToSave: Record<string, any> = {};
      Object.values(STORAGE_KEYS).forEach(key => {
        if (data[key] !== undefined) {
          itemsToSave[key] = data[key];
        }
      });
      
      await this.setMultiple(itemsToSave);
    } catch (error) {
      console.error('Failed to import data:', error);
      throw error;
    }
  }
}

// 型安全なストレージアクセス
export const storage = {
  // 習慣データ
  habits: {
    async get() {
      return StorageManager.getItem(STORAGE_KEYS.HABITS);
    },
    async set(data: any) {
      return StorageManager.setItem(STORAGE_KEYS.HABITS, data);
    },
  },
  
  // 記録データ
  records: {
    async get() {
      return StorageManager.getItem(STORAGE_KEYS.RECORDS);
    },
    async set(data: any) {
      return StorageManager.setItem(STORAGE_KEYS.RECORDS, data);
    },
  },
  
  // 日記データ
  diaryEntries: {
    async get() {
      return StorageManager.getItem(STORAGE_KEYS.DIARY_ENTRIES);
    },
    async set(data: any) {
      return StorageManager.setItem(STORAGE_KEYS.DIARY_ENTRIES, data);
    },
  },
  
  // タイムアタックセッション
  timeAttackSessions: {
    async get() {
      return StorageManager.getItem(STORAGE_KEYS.TIME_ATTACK_SESSIONS);
    },
    async set(data: any) {
      return StorageManager.setItem(STORAGE_KEYS.TIME_ATTACK_SESSIONS, data);
    },
  },
  
  // アプリ設定
  appSettings: {
    async get() {
      return StorageManager.getItem(STORAGE_KEYS.APP_SETTINGS);
    },
    async set(data: any) {
      return StorageManager.setItem(STORAGE_KEYS.APP_SETTINGS, data);
    },
  },
  
  // AI設定
  aiSettings: {
    async get() {
      return StorageManager.getItem(STORAGE_KEYS.AI_SETTINGS);
    },
    async set(data: any) {
      return StorageManager.setItem(STORAGE_KEYS.AI_SETTINGS, data);
    },
  },
  
  // AI利用状況
  aiUsage: {
    async get() {
      return StorageManager.getItem(STORAGE_KEYS.AI_USAGE);
    },
    async set(data: any) {
      return StorageManager.setItem(STORAGE_KEYS.AI_USAGE, data);
    },
  },
  
  // 習慣チェーン
  habitChains: {
    async get() {
      return StorageManager.getItem(STORAGE_KEYS.HABIT_CHAINS);
    },
    async set(data: any) {
      return StorageManager.setItem(STORAGE_KEYS.HABIT_CHAINS, data);
    },
  },
  
  // イレギュラー設定
  irregularSettings: {
    async get() {
      return StorageManager.getItem(STORAGE_KEYS.IRREGULAR_SETTINGS);
    },
    async set(data: any) {
      return StorageManager.setItem(STORAGE_KEYS.IRREGULAR_SETTINGS, data);
    },
  },
};
