import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  BookOpen, 
  Save, 
  Calendar, 
  Star, 
  Tag, 
  Mic, 
  Camera, 
  Type, 
  MicOff,
  Trash2,
  Edit3,
  Heart,
  Smile,
  Meh,
  Frown,
  Clock,
  Search
} from 'lucide-react';

interface DiaryEntry {
  id: string;
  date: string;
  content: string;
  mood: number;
  tags: string[];
  type: 'daily' | 'failure' | 'success' | 'reflection' | 'gratitude';
  category?: string;
  lessons?: string[];
  goals?: string[];
  createdAt: number;
  updatedAt: number;
}

const DiaryScreen: React.FC = () => {
  const navigate = useNavigate();
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [currentEntry, setCurrentEntry] = useState<DiaryEntry | null>(null);
  const [content, setContent] = useState('');
  const [mood, setMood] = useState(3);
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [entryType, setEntryType] = useState<'daily' | 'failure' | 'success' | 'reflection' | 'gratitude'>('daily');
  const [category, setCategory] = useState('');
  const [lessons, setLessons] = useState<string[]>([]);
  const [newLesson, setNewLesson] = useState('');
  const [goals, setGoals] = useState<string[]>([]);
  const [newGoal, setNewGoal] = useState('');

  // 今日の日付
  const today = new Date().toISOString().split('T')[0];

  // ローカルストレージから読み込み
  useEffect(() => {
    const savedEntries = localStorage.getItem('diaryEntries');
    if (savedEntries) {
      setEntries(JSON.parse(savedEntries));
    }
  }, []);

  // ローカルストレージに保存
  useEffect(() => {
    localStorage.setItem('diaryEntries', JSON.stringify(entries));
  }, [entries]);

  // 今日のエントリーを読み込み
  useEffect(() => {
    const todayEntry = entries.find(entry => entry.date === today);
    if (todayEntry) {
      setCurrentEntry(todayEntry);
      setContent(todayEntry.content);
      setMood(todayEntry.mood);
      setTags(todayEntry.tags);
      setEntryType(todayEntry.type);
      setCategory(todayEntry.category || '');
      setLessons(todayEntry.lessons || []);
      setGoals(todayEntry.goals || []);
    } else {
      setCurrentEntry(null);
      setContent('');
      setMood(3);
      setTags([]);
      setEntryType('daily');
      setCategory('');
      setLessons([]);
      setGoals([]);
    }
  }, [entries, today]);

  // 保存
  const saveEntry = () => {
    if (!content.trim()) return;

    const entry: DiaryEntry = {
      id: currentEntry?.id || Date.now().toString(),
      date: today,
      content: content.trim(),
      mood,
      tags,
      type: entryType,
      category: category || undefined,
      lessons: lessons.length > 0 ? lessons : undefined,
      goals: goals.length > 0 ? goals : undefined,
      createdAt: currentEntry?.createdAt || Date.now(),
      updatedAt: Date.now(),
    };

    if (currentEntry) {
      setEntries(prev => prev.map(e => e.id === currentEntry.id ? entry : e));
    } else {
      setEntries(prev => [...prev, entry]);
    }
  };

  // タグ追加
  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags(prev => [...prev, newTag.trim()]);
      setNewTag('');
    }
  };

  // タグ削除
  const removeTag = (tagToRemove: string) => {
    setTags(prev => prev.filter(tag => tag !== tagToRemove));
  };

  // 学び追加
  const addLesson = () => {
    if (newLesson.trim() && !lessons.includes(newLesson.trim())) {
      setLessons(prev => [...prev, newLesson.trim()]);
      setNewLesson('');
    }
  };

  // 学び削除
  const removeLesson = (lessonToRemove: string) => {
    setLessons(prev => prev.filter(lesson => lesson !== lessonToRemove));
  };

  // 目標追加
  const addGoal = () => {
    if (newGoal.trim() && !goals.includes(newGoal.trim())) {
      setGoals(prev => [...prev, newGoal.trim()]);
      setNewGoal('');
    }
  };

  // 目標削除
  const removeGoal = (goalToRemove: string) => {
    setGoals(prev => prev.filter(goal => goal !== goalToRemove));
  };

  // 気分アイコン
  const getMoodIcon = (moodLevel: number) => {
    switch (moodLevel) {
      case 1: return <Frown className="w-5 h-5 text-red-500" />;
      case 2: return <Meh className="w-5 h-5 text-orange-500" />;
      case 3: return <Smile className="w-5 h-5 text-yellow-500" />;
      case 4: return <Heart className="w-5 h-5 text-pink-500" />;
      case 5: return <Star className="w-5 h-5 text-purple-500" />;
      default: return <Smile className="w-5 h-5 text-yellow-500" />;
    }
  };

  // 気分テキスト
  const getMoodText = (moodLevel: number) => {
    switch (moodLevel) {
      case 1: return 'とても悪い';
      case 2: return '悪い';
      case 3: return '普通';
      case 4: return '良い';
      case 5: return 'とても良い';
      default: return '普通';
    }
  };

  // エントリータイプの設定
  const entryTypes = [
    { value: 'daily', label: '📝 日記', color: 'amber' },
    { value: 'failure', label: '💥 失敗集', color: 'red' },
    { value: 'success', label: '🎉 成功記録', color: 'green' },
    { value: 'reflection', label: '🤔 振り返り', color: 'blue' },
    { value: 'gratitude', label: '🙏 感謝日記', color: 'purple' },
  ];

  // フィルタリングされたエントリー
  const filteredEntries = entries
    .filter(entry => 
      entry.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {/* ヘッダー */}
      <div className="bg-white/80 backdrop-blur-md px-4 py-4 border-b border-amber-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="p-2 hover:bg-amber-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-amber-700" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-amber-800 flex items-center gap-2">
                <BookOpen className="w-6 h-6" />
                日記
              </h1>
              <p className="text-amber-600 text-sm">{new Date().toLocaleDateString('ja-JP', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                weekday: 'long'
              })}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="p-2 hover:bg-amber-100 rounded-full transition-colors"
            >
              <Calendar className="w-5 h-5 text-amber-700" />
            </button>
            <button
              onClick={saveEntry}
              disabled={!content.trim()}
              className="p-2 bg-amber-600 text-white rounded-full hover:bg-amber-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              <Save className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* メインコンテンツ */}
      <div className="p-4">
        {showHistory ? (
          /* 履歴表示 */
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-amber-200">
              <div className="flex items-center gap-3 mb-4">
                <Search className="w-5 h-5 text-amber-600" />
                <input
                  type="text"
                  placeholder="日記を検索..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1 p-2 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
              </div>
            </div>

            <div className="space-y-4 max-h-96 overflow-y-auto">
              {filteredEntries.map(entry => (
                <div key={entry.id} className="bg-white rounded-2xl p-4 shadow-sm border border-amber-200 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-amber-600" />
                      <span className="text-sm text-amber-700 font-medium">
                        {new Date(entry.date).toLocaleDateString('ja-JP', { 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {getMoodIcon(entry.mood)}
                      <span className="text-xs text-gray-500">{getMoodText(entry.mood)}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 text-sm mb-3 line-clamp-3">
                    {entry.content}
                  </p>
                  
                  {entry.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {entry.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-amber-100 text-amber-700 text-xs rounded-full">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>最終更新: {new Date(entry.updatedAt).toLocaleString('ja-JP')}</span>
                    <button
                      onClick={() => {
                        setCurrentEntry(entry);
                        setContent(entry.content);
                        setMood(entry.mood);
                        setTags(entry.tags);
                        setShowHistory(false);
                      }}
                      className="flex items-center gap-1 text-amber-600 hover:text-amber-700"
                    >
                      <Edit3 className="w-3 h-3" />
                      編集
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* 日記作成 */
          <div className="space-y-6">
            {/* エントリータイプ選択 */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-amber-200">
              <h3 className="text-lg font-semibold text-amber-800 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                エントリータイプ
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {entryTypes.map(type => (
                  <button
                    key={type.value}
                    onClick={() => setEntryType(type.value as any)}
                    className={`p-3 rounded-xl border-2 transition-all duration-200 text-sm font-medium ${
                      entryType === type.value
                        ? `bg-${type.color}-100 border-${type.color}-300 text-${type.color}-800`
                        : `border-gray-200 hover:border-${type.color}-200 hover:bg-${type.color}-50`
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 気分選択 */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-amber-200">
              <h3 className="text-lg font-semibold text-amber-800 mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5" />
                今日の気分
              </h3>
              <div className="flex justify-between items-center">
                {[1, 2, 3, 4, 5].map(level => (
                  <button
                    key={level}
                    onClick={() => setMood(level)}
                    className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-200 ${
                      mood === level 
                        ? 'bg-amber-100 border-2 border-amber-300' 
                        : 'hover:bg-amber-50'
                    }`}
                  >
                    {getMoodIcon(level)}
                    <span className="text-xs text-amber-700">{getMoodText(level)}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* カテゴリ（失敗集・成功記録用） */}
            {(entryType === 'failure' || entryType === 'success') && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-amber-200">
                <h3 className="text-lg font-semibold text-amber-800 mb-4 flex items-center gap-2">
                  <Tag className="w-5 h-5" />
                  {entryType === 'failure' ? '失敗のカテゴリ' : '成功のカテゴリ'}
                </h3>
                <input
                  type="text"
                  placeholder={entryType === 'failure' ? '例: 仕事、人間関係、健康...' : '例: 仕事、学習、習慣...'}
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-3 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
              </div>
            )}

            {/* 学び（失敗集・振り返り用） */}
            {(entryType === 'failure' || entryType === 'reflection') && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-amber-200">
                <h3 className="text-lg font-semibold text-amber-800 mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  学んだこと
                </h3>
                <div className="space-y-3 mb-4">
                  {lessons.map((lesson, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-amber-50 rounded-lg">
                      <span className="text-amber-700 text-sm flex-1">{lesson}</span>
                      <button
                        onClick={() => removeLesson(lesson)}
                        className="text-amber-600 hover:text-amber-800"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="学んだことを追加..."
                    value={newLesson}
                    onChange={(e) => setNewLesson(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addLesson()}
                    className="flex-1 p-2 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-300"
                  />
                  <button
                    onClick={addLesson}
                    disabled={!newLesson.trim()}
                    className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                  >
                    追加
                  </button>
                </div>
              </div>
            )}

            {/* 目標（成功記録・振り返り用） */}
            {(entryType === 'success' || entryType === 'reflection') && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-amber-200">
                <h3 className="text-lg font-semibold text-amber-800 mb-4 flex items-center gap-2">
                  <Star className="w-5 h-5" />
                  目標・次のステップ
                </h3>
                <div className="space-y-3 mb-4">
                  {goals.map((goal, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-amber-50 rounded-lg">
                      <span className="text-amber-700 text-sm flex-1">{goal}</span>
                      <button
                        onClick={() => removeGoal(goal)}
                        className="text-amber-600 hover:text-amber-800"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="目標を追加..."
                    value={newGoal}
                    onChange={(e) => setNewGoal(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addGoal()}
                    className="flex-1 p-2 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-300"
                  />
                  <button
                    onClick={addGoal}
                    disabled={!newGoal.trim()}
                    className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                  >
                    追加
                  </button>
                </div>
              </div>
            )}

            {/* タグ管理 */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-amber-200">
              <h3 className="text-lg font-semibold text-amber-800 mb-4 flex items-center gap-2">
                <Tag className="w-5 h-5" />
                タグ
              </h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {tags.map(tag => (
                  <span key={tag} className="flex items-center gap-1 px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm">
                    #{tag}
                    <button
                      onClick={() => removeTag(tag)}
                      className="hover:text-amber-900"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="新しいタグを追加..."
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addTag()}
                  className="flex-1 p-2 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
                <button
                  onClick={addTag}
                  disabled={!newTag.trim()}
                  className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  追加
                </button>
              </div>
            </div>

            {/* 日記本文 */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-amber-200">
              <h3 className="text-lg font-semibold text-amber-800 mb-4 flex items-center gap-2">
                <Type className="w-5 h-5" />
                {entryType === 'daily' && '今日の出来事'}
                {entryType === 'failure' && '失敗の詳細'}
                {entryType === 'success' && '成功の詳細'}
                {entryType === 'reflection' && '振り返り'}
                {entryType === 'gratitude' && '感謝の気持ち'}
              </h3>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={
                  entryType === 'daily' ? '今日あった出来事や感じたことを自由に書いてください...' :
                  entryType === 'failure' ? '何が起きたか、なぜ失敗したのかを詳しく書いてください...' :
                  entryType === 'success' ? '何を達成したか、どのように成功したのかを詳しく書いてください...' :
                  entryType === 'reflection' ? '今日を振り返って、良かったことや改善点を書いてください...' :
                  '今日感謝したいことや人について書いてください...'
                }
                className="w-full h-64 p-4 border border-amber-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-amber-300 text-gray-700 leading-relaxed"
              />
              <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
                <span>{content.length} 文字</span>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{new Date().toLocaleTimeString('ja-JP', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}</span>
                </div>
              </div>
            </div>

            {/* 保存ボタン */}
            <button
              onClick={saveEntry}
              disabled={!content.trim()}
              className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-2xl font-semibold hover:from-amber-600 hover:to-orange-600 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              {currentEntry ? '更新する' : '保存する'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiaryScreen;
