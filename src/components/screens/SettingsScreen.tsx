import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Settings as SettingsIcon,
  Bell,
  Palette,
  Shield,
  Database,
  Trash2,
  Download,
  Upload,
  User,
  MessageSquare,
  Send,
  Sparkles,
} from 'lucide-react';
import { AIPlanSelector } from '../AIPlanSelector';
import { AIUsageDisplay } from '../AIUsageDisplay';
import { AISettings, AIUsage, defaultAIPlans } from '../../types/ai';

type Theme = 'light' | 'dark' | 'auto';
type FontSize = 'small' | 'medium' | 'large';
type BackupFrequency = 'daily' | 'weekly' | 'monthly';
type StreakCounting = 'strict' | 'flexible';

interface AppSettings {
  notifications: {
    enabled: boolean;
    sound: boolean;
    vibration: boolean;
    dailyReminder: boolean;
    reminderTime: string; // 'HH:mm'
  };
  appearance: {
    theme: Theme;
    fontSize: FontSize;
    compactMode: boolean;
  };
  privacy: {
    dataCollection: boolean;
    analytics: boolean;
    crashReports: boolean;
  };
  data: {
    autoBackup: boolean;
    backupFrequency: BackupFrequency;
    cloudSync: boolean;
  };
  habits: {
    defaultReminderTime: string; // 'HH:mm'
    gracePeriod: number;
    streakCounting: StreakCounting;
  };
  ai: AISettings;
}

const SettingsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [settings, setSettings] = useState<AppSettings>({
    notifications: {
      enabled: true,
      sound: true,
      vibration: false,
      dailyReminder: true,
      reminderTime: '09:00',
    },
    appearance: {
      theme: 'auto',
      fontSize: 'medium',
      compactMode: false,
    },
    privacy: {
      dataCollection: false,
      analytics: false,
      crashReports: true,
    },
    data: {
      autoBackup: true,
      backupFrequency: 'weekly',
      cloudSync: false,
    },
    habits: {
      defaultReminderTime: '08:00',
      gracePeriod: 15,
      streakCounting: 'flexible',
    },
    ai: {
      enabled: true,
      planId: 'free',
      autoSuggestions: true,
      moodAnalysis: true,
      progressInsights: false,
      customPrompts: false,
    },
  });

  const [activeTab, setActiveTab] = useState<'notifications' | 'appearance' | 'privacy' | 'data' | 'habits' | 'ai'>('notifications');
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [showAIPlanSelector, setShowAIPlanSelector] = useState(false);
  const [aiUsage] = useState<AIUsage>({
    userId: 'user1',
    planId: 'free',
    currentMonth: '2024-01',
    usage: {
      requestsUsed: 3,
      tokensUsed: 1500,
      featuresUsed: ['habit-suggestion', 'mood-analysis'],
    },
    lastResetDate: '2024-01-01',
  });

  // init
  useEffect(() => {
    const saved = localStorage.getItem('appSettings');
    if (!saved) return;
    try {
      setSettings(JSON.parse(saved));
    } catch (e) {
      console.error('設定の読み込みに失敗しました:', e);
    }
  }, []);

  const saveSettings = (newSettings: AppSettings) => {
    try {
      localStorage.setItem('appSettings', JSON.stringify(newSettings));
      setSettings(newSettings);
    } catch (e) {
      console.error('設定の保存に失敗しました:', e);
    }
  };

  const updateSettings = <K extends keyof AppSettings, T extends keyof AppSettings[K]>(
    section: K,
    key: T,
    value: AppSettings[K][T]
  ) => {
    const next = { ...settings, [section]: { ...settings[section], [key]: value } };
    saveSettings(next);
  };

  const handleAIPlanSelect = (planId: string) => {
    updateSettings('ai', 'planId', planId);
    setShowAIPlanSelector(false);
  };

  const resetToDefaults = () => {
    const defaults: AppSettings = {
      notifications: {
        enabled: true,
        sound: true,
        vibration: false,
        dailyReminder: true,
        reminderTime: '09:00',
      },
      appearance: {
        theme: 'auto',
        fontSize: 'medium',
        compactMode: false,
      },
      privacy: {
        dataCollection: false,
        analytics: false,
        crashReports: true,
      },
      data: {
        autoBackup: true,
        backupFrequency: 'weekly',
        cloudSync: false,
      },
      habits: {
        defaultReminderTime: '08:00',
        gracePeriod: 15,
        streakCounting: 'flexible',
      },
      ai: {
        enabled: true,
        planId: 'free',
        autoSuggestions: true,
        moodAnalysis: true,
        progressInsights: false,
        customPrompts: false,
      },
    };
    saveSettings(defaults);
    setShowResetDialog(false);
  };

  const exportData = () => {
    const habits = localStorage.getItem('habits');
    const logs = localStorage.getItem('habitLogs');
    const appSettings = localStorage.getItem('appSettings');
    const payload = {
      habits: habits ? JSON.parse(habits) : [],
      logs: logs ? JSON.parse(logs) : [],
      settings: appSettings ? JSON.parse(appSettings) : {},
      exportDate: new Date().toISOString(),
    };
    const dataStr = JSON.stringify(payload, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `habit-tracker-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setShowExportDialog(false);
  };

  const importData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const data = JSON.parse(String(ev.target?.result));
        if (data.habits) localStorage.setItem('habits', JSON.stringify(data.habits));
        if (data.logs) localStorage.setItem('habitLogs', JSON.stringify(data.logs));
        if (data.settings) {
          localStorage.setItem('appSettings', JSON.stringify(data.settings));
          setSettings(data.settings);
        }
        alert('データのインポートが完了しました。');
      } catch (err) {
        alert('データのインポートに失敗しました。');
        console.error('Import error:', err);
      }
    };
    reader.readAsText(file);
  };

  const clearAllData = () => {
    if (!window.confirm('本当に全てのデータを削除しますか？この操作は取り消せません。')) return;
    localStorage.removeItem('habits');
    localStorage.removeItem('habitLogs');
    localStorage.removeItem('appSettings');
    alert('全てのデータが削除されました。');
  };

  const tabs = [
    { id: 'notifications', label: '通知', icon: Bell },
    { id: 'appearance', label: '外観', icon: Palette },
    { id: 'privacy', label: 'プライバシー', icon: Shield },
    { id: 'data', label: 'データ', icon: Database },
    { id: 'habits', label: '習慣設定', icon: User },
    { id: 'ai', label: 'AI機能', icon: Sparkles },
  ] as const;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-4">
            <button
              onClick={() => navigate('/')}
              className="mr-3 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900">設定</h1>
            </div>
            <SettingsIcon className="w-6 h-6 text-gray-500" />
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <nav className="space-y-1">
              {tabs.map((t) => {
                const Icon = t.icon;
                return (
              <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                      activeTab === t.id ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    {t.label}
              </button>
                );
              })}
            </nav>
            </div>
            
          {/* Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow">
              {/* Notifications */}
              {activeTab === 'notifications' && (
                <div className="p-6 space-y-6">
                  <h2 className="text-lg font-medium text-gray-900">通知設定</h2>

                  <ToggleRow
                    title="通知を有効にする"
                    desc="アプリからの通知を受け取ります"
                    checked={settings.notifications.enabled}
                    onChange={(v) => updateSettings('notifications', 'enabled', v)}
                  />

                  <ToggleRow
                    title="通知音"
                    desc="通知時に音を鳴らします"
                    checked={settings.notifications.sound}
                    onChange={(v) => updateSettings('notifications', 'sound', v)}
                  />

                  <ToggleRow
                    title="バイブレーション"
                    desc="通知時にバイブレーションを発生させます"
                    checked={settings.notifications.vibration}
                    onChange={(v) => updateSettings('notifications', 'vibration', v)}
                  />

                  <ToggleRow
                    title="日次リマインダー"
                    desc="毎日習慣の記録を思い出させます"
                    checked={settings.notifications.dailyReminder}
                    onChange={(v) => updateSettings('notifications', 'dailyReminder', v)}
                  />

                  {settings.notifications.dailyReminder && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">リマインダー時間</label>
                      <input
                        type="time"
                        value={settings.notifications.reminderTime}
                        onChange={(e) => updateSettings('notifications', 'reminderTime', e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                </div>
            )}
          </div>
        )}

              {/* Appearance */}
              {activeTab === 'appearance' && (
                <div className="p-6 space-y-6">
                  <h2 className="text-lg font-medium text-gray-900">外観設定</h2>

                  <SelectRow
                    label="テーマ"
                    value={settings.appearance.theme}
                    onChange={(v) => updateSettings('appearance', 'theme', v as Theme)}
                    options={[
                      { value: 'light', label: 'ライト' },
                      { value: 'dark', label: 'ダーク' },
                      { value: 'auto', label: '自動' },
                    ]}
                  />

                  <SelectRow
                    label="フォントサイズ"
                    value={settings.appearance.fontSize}
                    onChange={(v) => updateSettings('appearance', 'fontSize', v as FontSize)}
                    options={[
                      { value: 'small', label: '小' },
                      { value: 'medium', label: '中' },
                      { value: 'large', label: '大' },
                    ]}
                  />

                  <ToggleRow
                    title="コンパクトモード"
                    desc="より多くの情報を表示します"
                    checked={settings.appearance.compactMode}
                    onChange={(v) => updateSettings('appearance', 'compactMode', v)}
                  />
          </div>
        )}

              {/* Privacy */}
              {activeTab === 'privacy' && (
                <div className="p-6 space-y-6">
                  <h2 className="text-lg font-medium text-gray-900">プライバシー設定</h2>

                  <ToggleRow
                    title="データ収集"
                    desc="使用状況データの収集を許可します"
                    checked={settings.privacy.dataCollection}
                    onChange={(v) => updateSettings('privacy', 'dataCollection', v)}
                  />

                  <ToggleRow
                    title="分析データ"
                    desc="アプリの改善のための分析データを送信します"
                    checked={settings.privacy.analytics}
                    onChange={(v) => updateSettings('privacy', 'analytics', v)}
                  />

                  <ToggleRow
                    title="クラッシュレポート"
                    desc="アプリのクラッシュ情報を送信します"
                    checked={settings.privacy.crashReports}
                    onChange={(v) => updateSettings('privacy', 'crashReports', v)}
                  />
          </div>
        )}

              {/* Data */}
              {activeTab === 'data' && (
                <div className="p-6 space-y-6">
                  <h2 className="text-lg font-medium text-gray-900">データ管理</h2>

                  <ToggleRow
                    title="自動バックアップ"
                    desc="データを自動的にバックアップします"
                    checked={settings.data.autoBackup}
                    onChange={(v) => updateSettings('data', 'autoBackup', v)}
                  />

                  {settings.data.autoBackup && (
                    <SelectRow
                      label="バックアップ頻度"
                      value={settings.data.backupFrequency}
                      onChange={(v) => updateSettings('data', 'backupFrequency', v as BackupFrequency)}
                      options={[
                        { value: 'daily', label: '毎日' },
                        { value: 'weekly', label: '毎週' },
                        { value: 'monthly', label: '毎月' },
                      ]}
                    />
                  )}

                  <ToggleRow
                    title="クラウド同期"
                    desc="複数デバイス間でデータを同期します"
                    checked={settings.data.cloudSync}
                    onChange={(v) => updateSettings('data', 'cloudSync', v)}
                  />

                  <div className="border-t pt-6">
                    <h3 className="text-sm font-medium text-gray-900 mb-4">データ操作</h3>
                    <div className="space-y-3">
                  <button
                        onClick={() => setShowExportDialog(true)}
                        className="flex items-center w-full px-4 py-2 text-sm text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-md"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        データをエクスポート
                  </button>
                      <label className="flex items-center w-full px-4 py-2 text-sm text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-md cursor-pointer">
                        <Upload className="w-4 h-4 mr-2" />
                        データをインポート
                        <input type="file" accept=".json" onChange={importData} className="hidden" />
                </label>
                  <button
                        onClick={clearAllData}
                        className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        全てのデータを削除
                  </button>
                      </div>
                    </div>
                </div>
              )}

              {/* Habits */}
              {activeTab === 'habits' && (
                <div className="p-6 space-y-6">
                  <h2 className="text-lg font-medium text-gray-900">習慣設定</h2>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">デフォルトリマインダー時間</label>
                            <input
                              type="time"
                      value={settings.habits.defaultReminderTime}
                      onChange={(e) => updateSettings('habits', 'defaultReminderTime', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                          </div>

                    <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">猶予時間 (分)</label>
                      <input
                      type="number"
                      min={0}
                      max={60}
                      value={settings.habits.gracePeriod}
                      onChange={(e) => updateSettings('habits', 'gracePeriod', parseInt(e.target.value) || 15)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                      </div>

                  <SelectRow
                    label="連続記録のカウント方法"
                    value={settings.habits.streakCounting}
                    onChange={(v) => updateSettings('habits', 'streakCounting', v as StreakCounting)}
                    options={[
                      { value: 'strict', label: '厳密（1日でも欠けるとリセット）' },
                      { value: 'flexible', label: '柔軟（数日程度の欠けは許容）' },
                    ]}
                  />
                    </div>
              )}
                  </div>

            {/* AI Settings */}
            {activeTab === 'ai' && (
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                  <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-500" />
                    AI機能設定
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <label className="text-sm font-medium text-gray-700">AI機能を有効にする</label>
                        <p className="text-xs text-gray-500">AIによる習慣提案や気分分析を利用できます</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.ai.enabled}
                          onChange={(e) => updateSettings('ai', { ...settings.ai, enabled: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>

                    {settings.ai.enabled && (
                      <>
                        <div className="border-t pt-4">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <label className="text-sm font-medium text-gray-700">現在のプラン</label>
                              <p className="text-xs text-gray-500">AI機能の利用制限を確認できます</p>
                            </div>
                            <button
                              onClick={() => setShowAIPlanSelector(true)}
                              className="px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded-md hover:bg-purple-200 transition-colors"
                            >
                              プラン変更
                            </button>
                          </div>
                          
                          <AIUsageDisplay usage={aiUsage} plan={defaultAIPlans.find(p => p.id === settings.ai.planId)!} />
                        </div>

                        <div className="border-t pt-4 space-y-3">
                          <div className="flex items-center justify-between">
                            <div>
                              <label className="text-sm font-medium text-gray-700">自動提案</label>
                              <p className="text-xs text-gray-500">習慣の自動提案を有効にします</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={settings.ai.autoSuggestions}
                                onChange={(e) => updateSettings('ai', { ...settings.ai, autoSuggestions: e.target.checked })}
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                          </div>

                          <div className="flex items-center justify-between">
                            <div>
                              <label className="text-sm font-medium text-gray-700">気分分析</label>
                              <p className="text-xs text-gray-500">気分データのAI分析を有効にします</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={settings.ai.moodAnalysis}
                                onChange={(e) => updateSettings('ai', { ...settings.ai, moodAnalysis: e.target.checked })}
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                          </div>

                          <div className="flex items-center justify-between">
                            <div>
                              <label className="text-sm font-medium text-gray-700">進捗インサイト</label>
                              <p className="text-xs text-gray-500">進捗データのAI分析を有効にします</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={settings.ai.progressInsights}
                                onChange={(e) => updateSettings('ai', { ...settings.ai, progressInsights: e.target.checked })}
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                          </div>

                          {settings.ai.planId === 'premium' && (
                            <div className="flex items-center justify-between">
                              <div>
                                <label className="text-sm font-medium text-gray-700">カスタムプロンプト</label>
                                <p className="text-xs text-gray-500">プレミアム限定：カスタムプロンプト機能</p>
                              </div>
                              <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={settings.ai.customPrompts}
                                  onChange={(e) => updateSettings('ai', { ...settings.ai, customPrompts: e.target.checked })}
                                  className="sr-only peer"
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                              </label>
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h4 className="text-sm font-medium text-blue-900 mb-2">AI機能について</h4>
                  <p className="text-xs text-blue-700 mb-2">
                    AI機能はGemini APIを使用しており、利用量に応じてコストが発生します。
                  </p>
                  <p className="text-xs text-blue-700">
                    無制限の無料AIは一般的に存在しません。高性能なAIモデルの運用には膨大な計算資源が必要です。
                  </p>
                </div>
              </div>
            )}

            {/* Reset button */}
            <div className="mt-6">
              <button
                onClick={() => setShowResetDialog(true)}
                className="w-full px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                設定をリセット
              </button>
                    </div>
                  </div>
                    </div>
      </main>

      {/* Reset Dialog */}
      {showResetDialog && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <h3 className="text-lg font-medium text-gray-900 mb-4">設定をリセット</h3>
            <p className="text-sm text-gray-600 mb-6">
              全ての設定をデフォルト値に戻します。この操作は取り消せません。
            </p>
            <div className="flex justify-end gap-3">
                <button
                onClick={() => setShowResetDialog(false)}
                className="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                キャンセル
                </button>
                <button
                onClick={resetToDefaults}
                className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                リセット
                </button>
            </div>
          </div>
        </div>
      )}

      {/* Export Dialog */}
      {showExportDialog && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <h3 className="text-lg font-medium text-gray-900 mb-4">データをエクスポート</h3>
            <p className="text-sm text-gray-600 mb-6">習慣データ、記録、設定をJSONファイルとしてダウンロードします。</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowExportDialog(false)}
                className="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                キャンセル
              </button>
                <button
                onClick={exportData}
                className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                エクスポート
              </button>
                      </div>
                    </div>
                      </div>
      )}

      {/* AI Plan Selector */}
      {showAIPlanSelector && (
        <AIPlanSelector
          currentPlanId={settings.ai.planId}
          onSelect={handleAIPlanSelect}
          onClose={() => setShowAIPlanSelector(false)}
        />
      )}
                    </div>
  );
};

/* --------------------------------- UI parts -------------------------------- */
const ToggleRow: React.FC<{
  title: string; desc?: string; checked: boolean; onChange: (v: boolean) => void;
}> = ({ title, desc, checked, onChange }) => (
          <div className="flex items-center justify-between">
              <div>
      <h3 className="text-sm font-medium text-gray-900">{title}</h3>
      {desc && <p className="text-sm text-gray-500">{desc}</p>}
              </div>
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only peer"
      />
      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
    </label>
            </div>
);

const SelectRow: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}> = ({ label, value, onChange, options }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
    </div>
  );

export default SettingsScreen;