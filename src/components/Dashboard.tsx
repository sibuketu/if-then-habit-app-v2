import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { BarChart3, Zap, Target, Settings, Crown, Sparkles } from 'lucide-react';
import BottomNavButton from './BottomNavButton';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    {
      id: 'habits',
      title: '習慣管理',
      icon: Target,
      emoji: '🎯',
      onClick: () => navigate('/habits'),
      path: '/habits'
    },
    {
      id: 'timeattack',
      title: 'タイムアタック',
      icon: Zap,
      emoji: '⚡',
      onClick: () => navigate('/timeattack'),
      path: '/timeattack'
    },
    {
      id: 'records',
      title: '記録',
      icon: BarChart3,
      emoji: '📊',
      onClick: () => navigate('/records'),
      path: '/records'
    },
    {
      id: 'settings',
      title: '設定',
      icon: Settings,
      emoji: '🔧',
      onClick: () => navigate('/settings'),
      path: '/settings'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100 px-4 py-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            習慣トラッカー
          </h1>
          <p className="text-sm text-gray-600">
            今日も一歩ずつ、理想の自分に
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-4 py-6">
        {/* Today's Progress Card */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 mb-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold">今日の進捗</h2>
              <p className="text-blue-100 text-sm">頑張っていますね！</p>
            </div>
            <div className="text-3xl">🎯</div>
          </div>
          <div className="flex space-x-4">
            <div className="text-center">
              <div className="text-2xl font-bold">7</div>
              <div className="text-xs text-blue-100">継続日数</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">3/4</div>
              <div className="text-xs text-blue-100">今日の習慣</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">85%</div>
              <div className="text-xs text-blue-100">今月達成率</div>
            </div>
          </div>
        </div>

        {/* App Selection */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 px-2">アプリ選択</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 習慣トラッカー */}
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all cursor-pointer" onClick={() => navigate('/habits')}>
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Target className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">習慣トラッカー</h4>
                  <p className="text-sm text-gray-500">If-Then習慣管理</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">基本機能</span>
                <div className="flex items-center space-x-1">
                  <Sparkles className="w-3 h-3 text-yellow-500" />
                  <span className="text-xs text-gray-600">無料</span>
                </div>
              </div>
            </div>

            {/* タイムアタック */}
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all cursor-pointer" onClick={() => navigate('/timeattack')}>
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Zap className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">タイムアタック</h4>
                  <p className="text-sm text-gray-500">ゲーム感覚で習慣実行</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">プレミアム機能</span>
                <div className="flex items-center space-x-1">
                  <Crown className="w-3 h-3 text-yellow-500" />
                  <span className="text-xs text-gray-600">プレミアム</span>
                </div>
              </div>
            </div>
          </div>

          {/* プランアップグレード */}
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold mb-1">プレミアムプラン</h4>
                <p className="text-sm text-yellow-100">全ての機能を無制限で利用</p>
              </div>
              <button className="px-4 py-2 bg-white text-orange-500 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
                アップグレード
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-gray-200 px-2 py-2 safe-area-pb sticky bottom-0">
        <div className="flex justify-around items-center">
          {navItems.map((item) => (
            <BottomNavButton
              key={item.id}
              title={item.title}
              icon={item.icon}
              emoji={item.emoji}
              onClick={item.onClick}
              isActive={location.pathname === item.path || (location.pathname === '/' && item.id === 'results')}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;