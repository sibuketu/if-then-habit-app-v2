import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BookOpen, 
  Zap, 
  Settings, 
  Target, 
  BarChart3, 
  Crown, 
  Sparkles,
  Plus,
  Edit3,
  Trash2,
  Calendar,
  Clock,
  TrendingUp
} from 'lucide-react';
import { useAppStore } from '../../store';

const HomeScreen: React.FC = () => {
  const navigate = useNavigate();
  const { habits, records } = useAppStore();
  const [showSettings, setShowSettings] = useState(false);

  // 今日の日付
  const today = new Date().toISOString().split('T')[0];
  const todayRecords = records.filter(r => r.date === today);
  const completedToday = todayRecords.filter(r => r.completed).length;
  const totalHabits = habits.length;

  // アプリ内アプリの定義
  const appOptions = [
    {
      id: 'timeattack',
      title: 'タイムアタック',
      description: 'ゲーム感覚で習慣をクリア',
      icon: Zap,
      color: 'from-yellow-500 to-red-500',
      features: ['スピードラン', 'スプリット記録', 'ベストタイム'],
      route: '/timeattack'
    },
    {
      id: 'diary',
      title: '日記',
      description: '日々の振り返りと記録',
      icon: BookOpen,
      color: 'from-green-500 to-teal-500',
      features: ['日記作成', '気分記録', 'タグ管理'],
      route: '/diary'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* ヘッダー */}
      <div className="bg-white/80 backdrop-blur-md px-4 py-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">ホーム</h1>
            <p className="text-gray-600 mt-1">習慣管理アプリへようこそ</p>
          </div>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
          >
            <Settings className="w-6 h-6 text-gray-600" />
          </button>
        </div>
      </div>

      {/* メインコンテンツ */}
      <div className="p-4">
        {showSettings ? (
          /* 設定画面 */
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <button
                onClick={() => setShowSettings(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Plus className="w-5 h-5 text-gray-600 rotate-45" />
              </button>
              <h2 className="text-2xl font-bold text-gray-800">設定</h2>
            </div>

            {/* 今日のサマリー */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-500" />
                今日の進捗
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">{completedToday}</div>
                  <div className="text-sm text-gray-600">完了</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-800">{totalHabits}</div>
                  <div className="text-sm text-gray-600">総習慣数</div>
                </div>
              </div>
              {totalHabits > 0 && (
                <div className="mt-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>進捗率</span>
                    <span>{Math.round((completedToday / totalHabits) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(completedToday / totalHabits) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>

            {/* 設定オプション */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">アプリ設定</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Edit3 className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="text-gray-700">データの編集</span>
                  </div>
                  <div className="text-gray-400">→</div>
                </button>
                <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-gray-700">統計・分析</span>
                  </div>
                  <div className="text-gray-400">→</div>
                </button>
                <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Clock className="w-4 h-4 text-purple-600" />
                    </div>
                    <span className="text-gray-700">バックアップ</span>
                  </div>
                  <div className="text-gray-400">→</div>
                </button>
              </div>
            </div>

            {/* プレミアムプラン */}
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Crown className="w-6 h-6" />
                  <h3 className="text-lg font-bold">プレミアムプラン</h3>
                </div>
                <Sparkles className="w-5 h-5" />
              </div>
              <p className="text-yellow-100 mb-4">すべての機能を無制限で利用</p>
              <button className="w-full bg-white text-orange-500 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
                アップグレード
              </button>
            </div>
          </div>
        ) : (
          /* アプリ選択画面 */
          <div className="space-y-6">
            {/* 今日のサマリー */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-500" />
                今日の進捗
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">{completedToday}</div>
                  <div className="text-sm text-gray-600">完了</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-800">{totalHabits}</div>
                  <div className="text-sm text-gray-600">総習慣数</div>
                </div>
              </div>
              {totalHabits > 0 && (
                <div className="mt-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>進捗率</span>
                    <span>{Math.round((completedToday / totalHabits) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(completedToday / totalHabits) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>

            {/* アプリ選択 */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">アプリを選択</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {appOptions.map((app) => {
                  const IconComponent = app.icon;
                  return (
                    <div
                      key={app.id}
                      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105"
                      onClick={() => navigate(app.route)}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-12 h-12 bg-gradient-to-r ${app.color} rounded-xl flex items-center justify-center`}>
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <div className="text-gray-400">→</div>
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{app.title}</h3>
                      <p className="text-gray-600 text-sm mb-4">{app.description}</p>
                      
                      <div className="space-y-2">
                        {app.features.map((feature, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                            <span className="text-xs text-gray-500">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* プレミアムプラン */}
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Crown className="w-6 h-6" />
                  <h3 className="text-lg font-bold">プレミアムプラン</h3>
                </div>
                <Sparkles className="w-5 h-5" />
              </div>
              <p className="text-yellow-100 mb-4">すべての機能を無制限で利用</p>
              <button className="w-full bg-white text-orange-500 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
                アップグレード
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeScreen;
