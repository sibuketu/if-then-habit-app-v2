import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Target, Zap, BookOpen, BarChart3, ArrowLeft } from 'lucide-react';

interface AppOption {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  bgColor: string;
  route: string;
  features: string[];
}

const AppSelector: React.FC = () => {
  const navigate = useNavigate();

  const apps: AppOption[] = [
    {
      id: 'habits',
      title: '習慣トラッカー',
      description: 'If-Then習慣の管理と記録',
      icon: Target,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      route: '/habits',
      features: ['If-Then習慣作成', '習慣記録', '進捗管理']
    },
    {
      id: 'timeattack',
      title: 'タイムアタック',
      description: 'ゲーム感覚で習慣を実行',
      icon: Zap,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      route: '/timeattack',
      features: ['RTAタイマー', 'スプリット記録', 'ベストタイム']
    },
    {
      id: 'diary',
      title: '日記アプリ',
      description: '習慣の振り返りと気づき',
      icon: BookOpen,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      route: '/diary',
      features: ['日記記録', '音声入力', '手書き認識']
    },
    {
      id: 'analytics',
      title: '分析ダッシュボード',
      description: '習慣の統計と可視化',
      icon: BarChart3,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      route: '/analytics',
      features: ['統計グラフ', '進捗分析', 'パフォーマンス']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* ヘッダー */}
      <div className="bg-white shadow-sm border-b border-gray-100 px-4 py-4">
        <div className="flex items-center">
          <button
            onClick={() => navigate('/')}
            className="mr-3 p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">アプリ選択</h1>
            <p className="text-sm text-gray-600">目的に応じてアプリを選択してください</p>
          </div>
        </div>
      </div>

      {/* メインコンテンツ */}
      <div className="p-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {apps.map((app) => {
              const Icon = app.icon;
              return (
                <div
                  key={app.id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all cursor-pointer hover:scale-105"
                  onClick={() => navigate(app.route)}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 ${app.bgColor} rounded-xl flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 ${app.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{app.title}</h3>
                      <p className="text-sm text-gray-600 mb-4">{app.description}</p>
                      
                      <div className="space-y-2">
                        {app.features.map((feature, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                            <span className="text-xs text-gray-500">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <button className="w-full py-2 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors">
                      アプリを開く
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* クイックアクセス */}
          <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">クイックアクセス</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {apps.map((app) => {
                const Icon = app.icon;
                return (
                  <button
                    key={app.id}
                    onClick={() => navigate(app.route)}
                    className="flex flex-col items-center space-y-2 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <div className={`w-10 h-10 ${app.bgColor} rounded-lg flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${app.color}`} />
                    </div>
                    <span className="text-xs font-medium text-gray-700">{app.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppSelector;
