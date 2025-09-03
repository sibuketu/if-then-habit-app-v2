import React, { useState, useEffect } from 'react';
import { X, User, Star, Zap, Target } from 'lucide-react';
import { useProfileStore, createInitialProfile } from '../store/profile';
import { PRESET_TITLES, TitleOption } from '../types/profile';
import { useLanguage } from '../hooks/useLanguage';

const ProfileModal: React.FC = () => {
  const { t } = useLanguage();
  const {
    profile,
    selectedTitle,
    isProfileModalOpen,
    setProfile,
    setSelectedTitle,
    updateTitle,
    closeProfileModal
  } = useProfileStore();

  const [customTitle, setCustomTitle] = useState('');
  const [selectedTitleId, setSelectedTitleId] = useState('');

  useEffect(() => {
    if (profile) {
      setSelectedTitleId(profile.title);
      setCustomTitle(profile.customTitle || '');
    }
  }, [profile]);

  const handleTitleSelect = (title: TitleOption) => {
    setSelectedTitle(title);
    setSelectedTitleId(title.id);
    setCustomTitle('');
  };

  const handleCustomTitleChange = (value: string) => {
    setCustomTitle(value);
    setSelectedTitleId('custom');
  };

  const handleSave = () => {
    if (!profile) {
      const newProfile = createInitialProfile(selectedTitleId);
      setProfile(newProfile);
    } else {
      updateTitle(selectedTitleId, customTitle || undefined);
    }
    closeProfileModal();
  };

  if (!isProfileModalOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center p-6 z-50">
      <div className="bg-gradient-to-r from-cyan-900/90 via-blue-900/90 to-purple-900/90 backdrop-blur-xl rounded-3xl p-8 max-w-4xl w-full border-2 border-cyan-500/50 shadow-2xl shadow-cyan-500/30 max-h-[90vh] overflow-y-auto">
        
        {/* ヘッダー */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center border-2 border-cyan-400/70 shadow-lg">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent font-orbitron tracking-wide drop-shadow-lg">
                アイデンティティ設定
              </h2>
              <p className="text-cyan-200 font-rajdhani text-lg drop-shadow-md">
                あなたの肩書きを選択して行動の一貫性を高めよう
              </p>
            </div>
          </div>
          <button
            onClick={closeProfileModal}
            className="text-cyan-300 hover:text-white text-3xl transition-all duration-300 hover:scale-110 drop-shadow-lg"
          >
            <X />
          </button>
        </div>

        {/* プリセット肩書き */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-cyan-200 mb-4 font-orbitron flex items-center gap-2">
            <Star className="w-5 h-5" />
            推奨肩書き
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRESET_TITLES.map((title) => (
              <div
                key={title.id}
                onClick={() => handleTitleSelect(title)}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                  selectedTitleId === title.id
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-cyan-400/70 shadow-xl shadow-cyan-500/30'
                    : 'bg-gradient-to-r from-gray-800/50 to-gray-700/50 border-gray-600/50 hover:border-cyan-400/50'
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{title.icon}</span>
                  <h4 className="text-lg font-bold text-white font-orbitron">{title.name}</h4>
                </div>
                <p className="text-gray-300 font-rajdhani text-sm">{title.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* カスタム肩書き */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-cyan-200 mb-4 font-orbitron flex items-center gap-2">
            <Zap className="w-5 h-5" />
            カスタム肩書き
          </h3>
          <div className="relative">
            <input
              type="text"
              value={customTitle}
              onChange={(e) => handleCustomTitleChange(e.target.value)}
              placeholder="例: 料理人、写真家、音楽家..."
              className="w-full px-4 py-3 bg-black/30 border-2 border-cyan-500/50 rounded-xl text-white font-rajdhani placeholder-gray-400 focus:border-cyan-400 focus:outline-none transition-all duration-300"
            />
          </div>
        </div>

        {/* 現在のプロフィール情報 */}
        {profile && (
          <div className="mb-8">
            <h3 className="text-xl font-bold text-cyan-200 mb-4 font-orbitron flex items-center gap-2">
              <Target className="w-5 h-5" />
              現在のステータス
            </h3>
            <div className="bg-gradient-to-r from-green-900/40 to-emerald-900/40 backdrop-blur-md rounded-xl p-6 border border-green-500/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-200 font-rajdhani">レベル</p>
                  <p className="text-2xl font-bold text-white font-orbitron">{profile.level}</p>
                </div>
                <div>
                  <p className="text-green-200 font-rajdhani">経験値</p>
                  <p className="text-2xl font-bold text-white font-orbitron">{profile.experience}</p>
                </div>
                <div>
                  <p className="text-green-200 font-rajdhani">達成習慣</p>
                  <p className="text-2xl font-bold text-white font-orbitron">{profile.achievements.length}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* アクションボタン */}
        <div className="flex gap-4">
          <button
            onClick={closeProfileModal}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white rounded-xl font-bold transition-all duration-300 font-rajdhani border-2 border-gray-500/50"
          >
            キャンセル
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white rounded-xl font-bold transition-all duration-300 font-rajdhani border-2 border-cyan-400/50 shadow-lg hover:shadow-cyan-500/30"
          >
            保存
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
