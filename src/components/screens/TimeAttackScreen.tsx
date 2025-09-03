import React, { useState, useCallback } from 'react';
import { Plus, Settings, Zap, Play, Clock, Target, Sun, Lightbulb, FileText, Check, RotateCcw, User } from 'lucide-react';
import { sampleHabitChains, HabitChain } from '../../data/sampleHabits';
import SpeedrunHUD from '../SpeedrunHUD';
import { sampleSpeedrunData } from '../../data/sampleSpeedrun';
import ErrorBoundary from '../ErrorBoundary';
import { useLanguage } from '../../hooks/useLanguage';
import { useProfileStore } from '../../store/profile';
import { getTitleById } from '../../types/profile';
import ProfileModal from '../ProfileModal';

const TimeAttackScreen: React.FC = () => {
  const { t, currentLanguage } = useLanguage();
  const { profile, openProfileModal } = useProfileStore();
  const [showCreateChain, setShowCreateChain] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showSpeedrun, setShowSpeedrun] = useState(false);
  const [selectedChain, setSelectedChain] = useState<HabitChain | null>(null);
  const [showTriggerSuggestions, setShowTriggerSuggestions] = useState(false);
  const [ifTrigger, setIfTrigger] = useState('');
  const [chainName, setChainName] = useState('');
  
  // 変更履歴管理
  const [changeHistory, setChangeHistory] = useState<Array<{
    type: string;
    description: string;
    timestamp: Date;
    canRevert: boolean;
  }>>([]);
  const [showUndoButton, setShowUndoButton] = useState(false);

  const categoryColors = {
    morning: 'from-orange-500 to-yellow-500',
    work: 'from-blue-500 to-purple-500',
    health: 'from-green-500 to-emerald-500',
    study: 'from-indigo-500 to-blue-500',
    evening: 'from-purple-500 to-pink-500'
  };

  const difficultyColors = {
    easy: 'text-green-400',
    medium: 'text-yellow-400',
    hard: 'text-red-400'
  };

  // 既存の習慣トリガー提案
  const existingTriggers = [
    '朝起きたら',
    'デスクに座ったら',
    '夜9時になったら',
    '新しい技術を学び始めるとき',
    '夕食後30分経ったら',
    '帰宅したら',
    'ストレスを感じたら',
    '運動前',
    '寝る前',
    '仕事を始める前',
    '休憩時間',
    '通勤中',
    'お風呂に入る前',
    '食事の前',
    'スマートフォンを手に取ったら'
  ];

  // 変更履歴を追加する関数
  const addToHistory = useCallback((type: string, description: string, canRevert: boolean = true) => {
    const newHistory = {
      type,
      description,
      timestamp: new Date(),
      canRevert
    };
    setChangeHistory(prev => [...prev, newHistory]);
    setShowUndoButton(true);
  }, []);

  // 一個前に戻る関数
  const undoLastChange = useCallback(() => {
    if (changeHistory.length > 0) {
      const lastChange = changeHistory[changeHistory.length - 1];
      setChangeHistory(prev => prev.slice(0, -1));
      
      if (changeHistory.length <= 1) {
        setShowUndoButton(false);
      }
      
      // ここで実際の戻る処理を実装
      console.log(`戻る: ${lastChange.description}`);
    }
  }, [changeHistory]);

  if (showSpeedrun) {
    return (
      <ErrorBoundary>
        <SpeedrunHUD 
          data={sampleSpeedrunData} 
          onBack={() => setShowSpeedrun(false)}
        />
      </ErrorBoundary>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white font-rajdhani overflow-hidden">
      {/* 超緊迫感のある背景エフェクト */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,255,0.2),transparent_70%)] animate-pulse"></div>
      <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(0,255,255,0.1)_25%,rgba(0,255,255,0.1)_75%,transparent_75%)] bg-[length:6px_6px] animate-pulse"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/15 to-transparent"></div>
      
      {/* 動的な光のエフェクト強化 */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-pulse"></div>
      <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent animate-pulse"></div>
      
      {/* 緊迫感のあるグリッド強化 */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,255,255,0.05)_1px,transparent_1px),linear-gradient(rgba(0,255,255,0.05)_1px,transparent_1px)] bg-[size:15px_15px]"></div>
      
      {/* 追加の光のエフェクト */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-cyan-500/10 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-blue-500/10 rounded-full blur-xl animate-pulse"></div>
      
      <div className="relative z-10">
        {/* 超緊迫感のあるヘッダー */}
        <div className="sticky top-0 z-20 bg-black/98 backdrop-blur-xl border-b-2 border-cyan-500/70 shadow-2xl shadow-cyan-500/30">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-xl flex items-center justify-center border-2 border-cyan-400/80 shadow-2xl shadow-cyan-500/40 animate-pulse">
                <Zap className="w-6 h-6 text-white animate-pulse drop-shadow-lg" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent tracking-widest animate-pulse drop-shadow-lg font-orbitron">
                  {t('appTitle')}
                </h1>
                <p className="text-cyan-200 text-sm tracking-wide drop-shadow-md font-rajdhani">{t('appSubtitle')}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {showUndoButton && (
                <button
                  onClick={undoLastChange}
                  className="px-3 py-2 bg-gradient-to-r from-red-600 via-orange-600 to-red-700 hover:from-red-700 hover:via-orange-700 hover:to-red-800 text-white rounded-lg border-2 border-red-400/70 text-xs transition-all duration-300 flex items-center gap-2 shadow-lg shadow-red-500/30 hover:shadow-red-500/50 transform hover:scale-105 font-rajdhani"
                  title="一個前に戻る"
                >
                  <RotateCcw className="w-4 h-4 animate-spin" />
                  {t('undo')}
                </button>
              )}
              <button
                onClick={openProfileModal}
                className="px-3 py-2 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-700 hover:from-purple-700 hover:via-pink-700 hover:to-purple-800 text-white rounded-lg border-2 border-purple-400/70 text-xs transition-all duration-300 flex items-center gap-2 shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transform hover:scale-105 font-rajdhani"
                title="プロフィール設定"
              >
                <User className="w-4 h-4" />
                プロフィール
              </button>
              <button
                onClick={() => setShowCreateChain(true)}
                className="px-4 py-2 bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 hover:from-green-700 hover:via-emerald-700 hover:to-green-800 text-white rounded-lg border-2 border-green-400/70 text-xs transition-all duration-300 flex items-center gap-2 shadow-lg shadow-green-500/30 hover:shadow-green-500/50 transform hover:scale-105 font-rajdhani"
              >
                <Plus className="w-4 h-4 animate-pulse" />
                {t('newChain')}
              </button>
              <button
                onClick={() => setShowSettings(true)}
                className="p-2 bg-gradient-to-r from-gray-800 to-gray-700 hover:from-gray-700 hover:to-gray-600 text-white rounded-lg border-2 border-gray-600/70 transition-all duration-300 shadow-lg shadow-gray-500/20 hover:shadow-gray-500/40 transform hover:scale-105"
              >
                <Settings className="w-4 h-4 animate-spin" />
              </button>
            </div>
          </div>
        </div>

        {/* メインコンテンツ */}
        <div className="p-6">
          <div className="mb-8">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent mb-4 tracking-widest drop-shadow-lg font-orbitron animate-pulse">
                {t('habitChains')}
              </h2>
              <div className="relative">
                <p className="text-cyan-200 text-lg tracking-wide drop-shadow-md bg-black/20 px-6 py-3 rounded-xl border-2 border-cyan-400/50 font-rajdhani font-bold">
                  {t('tapToStart')}
                </p>
                {/* 光るエフェクト */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-xl blur-sm animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* 習慣チェーン一覧 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleHabitChains.map((chain) => (
              <div
                key={chain.id}
                className={`bg-gradient-to-r ${categoryColors[chain.category]} bg-opacity-50 backdrop-blur-xl rounded-2xl p-6 border-2 border-cyan-500/40 hover:border-cyan-400/80 transition-all duration-300 cursor-pointer transform hover:scale-105 group shadow-2xl hover:shadow-cyan-500/60 hover:shadow-3xl relative overflow-hidden`}
                onClick={() => setSelectedChain(chain)}
              >
                {/* 背景の光るエフェクト */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-2xl blur-sm group-hover:from-cyan-500/10 group-hover:to-blue-500/10 transition-all duration-300"></div>
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-5">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-cyan-100 bg-clip-text text-transparent mb-4 group-hover:from-cyan-200 group-hover:to-white transition-all duration-300 font-orbitron tracking-wide drop-shadow-lg">
                        {chain.name}
                      </h3>
                                          <div className="flex items-center gap-3 text-sm mb-4">
                        <span className={`${difficultyColors[chain.difficulty]} font-rajdhani font-bold px-3 py-1 rounded-lg border-2 border-current/50 bg-black/30 shadow-lg drop-shadow-md`}>
                          {chain.difficulty.toUpperCase()}
                        </span>
                        <span className="text-cyan-300 font-bold text-lg">•</span>
                        <span className="text-green-300 font-bold bg-green-500/20 px-3 py-1 rounded-lg border-2 border-green-400/50 shadow-lg drop-shadow-md">
                    <span className="font-rajdhani">🔥 </span>
                    <span className="font-orbitron">{chain.streak}</span>
                    <span className="font-rajdhani">日連続</span>
                  </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-white text-xl group-hover:scale-110 group-hover:text-cyan-300 transition-all duration-300 font-orbitron animate-pulse drop-shadow-lg">▶</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-base">
                    <span className="text-cyan-200 bg-cyan-500/20 px-3 py-2 rounded-lg border-2 border-cyan-400/50 font-bold shadow-lg drop-shadow-md font-orbitron">⏱ {chain.estimatedTime}分</span>
                    <span className="text-white font-bold bg-white/20 px-3 py-2 rounded-lg border-2 border-white/50 shadow-lg drop-shadow-md font-orbitron">{chain.actions.length}{t('steps')}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* スピードラン開始ボタン */}
          <div className="mt-12">
            <div className="relative">
              {/* 背景の光るエフェクト */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 rounded-3xl blur-xl animate-pulse"></div>
              
              <button
                onClick={() => setShowSpeedrun(true)}
                className="relative w-full px-12 py-6 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 hover:from-cyan-700 hover:via-blue-700 hover:to-purple-700 text-white rounded-3xl font-bold text-2xl transition-all duration-300 flex items-center justify-center gap-6 shadow-2xl hover:shadow-cyan-500/60 transform hover:scale-105 font-orbitron border-2 border-cyan-400/70 animate-pulse drop-shadow-lg"
              >
                <span className="text-3xl animate-bounce drop-shadow-lg">🏁</span>
                <span className="drop-shadow-lg tracking-wider">{t('speedrunStart')}</span>
                <span className="text-2xl animate-pulse drop-shadow-lg">⚡</span>
              </button>
            </div>
            
            {/* 緊迫感のある説明 */}
            <div className="mt-4 text-center">
              <p className="text-cyan-300 font-rajdhani text-sm tracking-wide drop-shadow-md bg-black/20 px-4 py-2 rounded-lg border border-cyan-400/30">
                🎯 習慣チェーンを選択してタイムアタックを開始！
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 習慣チェーン詳細モーダル */}
      {selectedChain && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center p-6 z-50">
          <div className="bg-gradient-to-r from-cyan-900/90 via-blue-900/90 to-purple-900/90 backdrop-blur-xl rounded-3xl p-8 max-w-2xl w-full border-2 border-cyan-500/50 shadow-2xl shadow-cyan-500/30">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent mb-3 font-orbitron tracking-wide drop-shadow-lg">{selectedChain.name}</h2>
                <p className="text-cyan-200 font-rajdhani text-lg drop-shadow-md">{selectedChain.description}</p>
              </div>
              <button
                onClick={() => setSelectedChain(null)}
                className="text-cyan-300 hover:text-white text-3xl transition-all duration-300 hover:scale-110 drop-shadow-lg"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-cyan-900/40 to-blue-900/40 backdrop-blur-md rounded-xl p-6 border border-cyan-500/30 shadow-lg">
                <h3 className="text-xl font-bold text-cyan-200 mb-4 flex items-center gap-3 font-orbitron">
                  <Target className="w-6 h-6 text-cyan-400 drop-shadow-lg" />
                  {t('trigger')}
                </h3>
                <p className="text-white font-rajdhani text-lg drop-shadow-md">{selectedChain.trigger}</p>
              </div>
              
              <div className="bg-gradient-to-r from-green-900/40 to-emerald-900/40 backdrop-blur-md rounded-xl p-6 border border-green-500/30 shadow-lg">
                <h3 className="text-xl font-bold text-green-200 mb-4 flex items-center gap-3 font-orbitron">
                  <Play className="w-6 h-6 text-green-400 drop-shadow-lg" />
                  {t('actions')} ({selectedChain.actions.length}{t('steps')})
                </h3>
                <div className="space-y-3">
                  {selectedChain.actions.map((action, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0 mt-0.5 border-2 border-green-400/50 shadow-lg">
                        {index + 1}
                      </div>
                      <p className="text-white font-rajdhani text-lg drop-shadow-md">{action}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center justify-between text-base font-rajdhani">
                <div className="flex items-center gap-6">
                  <span className="text-cyan-200 bg-cyan-500/20 px-4 py-2 rounded-lg border-2 border-cyan-400/50 font-bold shadow-lg drop-shadow-md">
                    <span className="font-rajdhani">⏱️ </span>
                    <span className="font-orbitron">{selectedChain.estimatedTime}</span>
                    <span className="font-rajdhani">{t('minutes')}</span>
                  </span>
                  <span className={`${difficultyColors[selectedChain.difficulty]} px-4 py-2 rounded-lg border-2 border-current/50 font-bold shadow-lg drop-shadow-md bg-black/20`}>
                    {selectedChain.difficulty.toUpperCase()}
                  </span>
                </div>
                <span className="text-green-300 font-bold bg-green-500/20 px-4 py-2 rounded-lg border-2 border-green-400/50 shadow-lg drop-shadow-md">
                  <span className="font-rajdhani">🔥 </span>
                  <span className="font-orbitron">{selectedChain.streak}</span>
                  <span className="font-rajdhani">日連続</span>
                </span>
              </div>
            </div>
            
            <div className="flex gap-4 mt-8">
              <button
                onClick={() => setSelectedChain(null)}
                className="flex-1 px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-xl font-medium transition-all duration-200"
              >
                {t('close')}
              </button>
              <button
                onClick={() => {
                  setSelectedChain(null);
                  setShowSpeedrun(true);
                }}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-medium transition-all duration-200"
              >
                {t('timeAttackStart')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 習慣チェーン作成モーダル */}
      {showCreateChain && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-6 z-50">
          <div className="bg-gradient-to-r from-purple-900 to-pink-900 rounded-3xl p-8 max-w-2xl w-full border border-purple-500/20 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-3">
                <Sun className="w-8 h-8 text-yellow-400" />
                <h2 className="text-2xl font-bold text-white">{t('createHabitChain')}</h2>
                <Zap className="w-6 h-6 text-purple-400" />
              </div>
              <button
                onClick={() => {
                  setShowCreateChain(false);
                  setIfTrigger('');
                  setChainName('');
                  setShowTriggerSuggestions(false);
                }}
                className="text-gray-400 hover:text-white text-2xl"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-6">
              {/* If (もし〜なら) */}
              <div>
                <label className="block text-white font-medium mb-3 flex items-center gap-2">
                  <div className="w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">If</span>
                  </div>
                  <Lightbulb className="w-5 h-5 text-yellow-400" />
                  {t('ifTrigger')}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={ifTrigger}
                    onChange={(e) => {
                      setIfTrigger(e.target.value);
                      setChainName(e.target.value); // チェーン名も連動
                    }}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                    placeholder={t('ifTriggerPlaceholder')}
                    onFocus={() => setShowTriggerSuggestions(true)}
                  />
                  <button
                    onClick={() => setShowTriggerSuggestions(!showTriggerSuggestions)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-purple-400 hover:text-purple-300"
                  >
                    <Lightbulb className="w-5 h-5" />
                  </button>
                </div>
                
                {/* Ifセクションの説明 */}
                {showTriggerSuggestions && (
                  <div className="mt-3 p-4 bg-black/30 rounded-xl border border-purple-500/30">
                    <div className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <div className="space-y-2">
                        <div className="text-sm text-purple-300 font-medium">{t('ifSectionDescription')}</div>
                        <div className="text-xs text-gray-400 leading-relaxed">
                                                      <p dangerouslySetInnerHTML={{ __html: t('ifSectionPoint1') }}></p>
                            <p dangerouslySetInnerHTML={{ __html: t('ifSectionPoint2') }}></p>
                            <p dangerouslySetInnerHTML={{ __html: t('ifSectionPoint3') }}></p>
                            <p dangerouslySetInnerHTML={{ __html: t('ifSectionPoint4') }}></p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              {/* チェーン名 */}
              <div>
                <label className="block text-white font-medium mb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-400" />
                  <Lightbulb className="w-5 h-5 text-yellow-400" />
                  {t('chainName')}
                </label>
                <input
                  type="text"
                  value={chainName}
                  onChange={(e) => setChainName(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                  placeholder={t('chainNamePlaceholder')}
                />
              </div>
              
              {/* 説明 */}
              <div>
                <label className="block text-white font-medium mb-3">
                  {t('description')}
                </label>
                <textarea
                  className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 h-24 resize-none"
                                      placeholder={t('descriptionPlaceholder')}
                />
              </div>
              
              {/* それでは (~する) */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-white font-medium flex items-center gap-2">
                    <Zap className="w-5 h-5 text-green-400" />
                    <Lightbulb className="w-5 h-5 text-yellow-400" />
                    {t('thenActions')}
                  </label>
                  <button className="w-12 h-12 bg-blue-500 hover:bg-blue-600 rounded-lg flex items-center justify-center text-white transition-colors">
                    <Plus className="w-6 h-6" />
                  </button>
                </div>
                
                {/* アクション1 */}
                <div className="bg-gray-800/30 rounded-xl p-4 space-y-4">
                  <h4 className="text-white font-medium">{t('action1')}</h4>
                  
                  <div>
                    <label className="block text-gray-300 text-sm mb-2">{t('actionName')}</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                                              placeholder={t('actionNamePlaceholder')}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-sm mb-2">{t('targetTime')}</label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        className="flex-1 px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                        placeholder="0"
                        defaultValue="0"
                        min="0"
                      />
                      <span className="text-gray-300 self-center">{t('hours')}</span>
                      <input
                        type="number"
                        className="flex-1 px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                        placeholder="5"
                        defaultValue="5"
                        min="0"
                        max="59"
                      />
                      <span className="text-gray-300 self-center">{t('minutes')}</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-sm mb-2">{t('details')}</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                                              placeholder={t('detailsPlaceholder')}
                    />
                  </div>
                </div>
              </div>
              
              {/* 時間設定 */}
              <div>
                <h3 className="text-white font-medium mb-4">{t('timeSettings')}</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-gray-300 text-sm mb-2">{t('startTime')}</label>
                    <div className="relative">
                      <input
                        type="time"
                        className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white focus:outline-none focus:border-purple-500"
                      />
                      <Clock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm mb-2">{t('endTime')}</label>
                    <div className="relative">
                      <input
                        type="time"
                        className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white focus:outline-none focus:border-purple-500"
                      />
                      <Clock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <label className="block text-gray-300 text-sm mb-2">{t('totalTime')}</label>
                    <div className="text-white font-medium">5{t('minutes')}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="periodic"
                      className="w-4 h-4 text-purple-500 bg-gray-800 border-purple-500 rounded focus:ring-purple-500"
                    />
                    <label htmlFor="periodic" className="text-gray-300 text-sm">{t('executeRegularly')}</label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex gap-4 mt-8">
              <button
                onClick={() => {
                  setShowCreateChain(false);
                  setIfTrigger('');
                  setChainName('');
                  setShowTriggerSuggestions(false);
                }}
                className="flex-1 px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-xl font-medium transition-all duration-200"
              >
                {t('cancel')}
              </button>
              <button className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-medium transition-all duration-200">
                {t('create')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 設定モーダル */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-6 z-50">
          <div className="bg-gradient-to-r from-purple-900 to-pink-900 rounded-3xl p-8 max-w-2xl w-full border border-purple-500/20">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">{t('settingsTitle')}</h2>
              <p className="text-purple-300">{t('settingsSubtitle')}</p>
            </div>
            
            <div className="space-y-6">
              <div className="bg-gray-800/30 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">{t('chainManagement')}</h3>
                
                <div className="pt-4">
                  <button 
                    onClick={() => {
                      setShowCreateChain(true);
                      setShowSettings(false);
                    }}
                    className="w-full p-4 border-2 border-dashed border-green-500/50 rounded-xl text-green-300 hover:border-green-400 hover:text-green-200 transition-all duration-300 flex items-center justify-center gap-3 hover:scale-105"
                  >
                    <span className="text-xl">🔗</span>
                    <span className="font-medium">{t('createChainInSettings')}</span>
                  </button>
                </div>
              </div>
              
              <div className="bg-gray-800/30 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">{t('statistics')}</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-400">5</div>
                    <div className="text-gray-400 text-sm">{t('created')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">12</div>
                    <div className="text-gray-400 text-sm">{t('executions')}</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center mt-8">
              <button
                onClick={() => setShowSettings(false)}
                className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-medium transition-all duration-200"
              >
                {t('close')}
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* プロフィールモーダル */}
      <ProfileModal />
    </div>
  );
};

export default TimeAttackScreen;
