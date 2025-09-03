export interface Profile {
  id: string;
  title: string;           // 選択された肩書き
  customTitle?: string;    // 自作入力の肩書き
  level: number;           // 肩書きレベル（1-10）
  experience: number;      // 経験値
  achievements: string[];  // 達成した習慣ID
  createdAt: Date;
  updatedAt: Date;
}

export interface TitleOption {
  id: string;
  name: string;
  description: string;
  category: 'productivity' | 'health' | 'learning' | 'creativity' | 'business';
  icon: string;
  color: string;
  recommendedHabits: string[]; // 推奨習慣チェーンID
}

export const PRESET_TITLES: TitleOption[] = [
  {
    id: 'reader',
    name: '読書家',
    description: '知識を深め、思考を広げる読書習慣を身につける',
    category: 'learning',
    icon: '📚',
    color: 'from-orange-500 to-red-500',
    recommendedHabits: ['morning-routine', 'study-session']
  },
  {
    id: 'runner',
    name: 'ランナー',
    description: '体力と精神力の両方を鍛えるランニング習慣',
    category: 'health',
    icon: '🏃‍♂️',
    color: 'from-green-500 to-blue-500',
    recommendedHabits: ['morning-vitality', 'health-check']
  },
  {
    id: 'programmer',
    name: 'プログラマー',
    description: '技術力を向上させ、創造的な問題解決を目指す',
    category: 'learning',
    icon: '💻',
    color: 'from-purple-500 to-pink-500',
    recommendedHabits: ['study-session', 'focus-work']
  },
  {
    id: 'artist',
    name: 'アーティスト',
    description: '感性を磨き、創造的な表現力を高める',
    category: 'creativity',
    icon: '🎨',
    color: 'from-pink-500 to-purple-500',
    recommendedHabits: ['evening-relax', 'creative-session']
  },
  {
    id: 'entrepreneur',
    name: '起業家',
    description: 'ビジネスセンスと戦略的思考を身につける',
    category: 'business',
    icon: '🚀',
    color: 'from-blue-500 to-cyan-500',
    recommendedHabits: ['focus-work', 'business-planning']
  },
  {
    id: 'meditator',
    name: '瞑想家',
    description: '心の平静と自己理解を深める瞑想習慣',
    category: 'health',
    icon: '🧘‍♀️',
    color: 'from-indigo-500 to-purple-500',
    recommendedHabits: ['morning-vitality', 'evening-relax']
  }
];

export const getTitleById = (id: string): TitleOption | undefined => {
  return PRESET_TITLES.find(title => title.id === id);
};

export const getTitlesByCategory = (category: TitleOption['category']): TitleOption[] => {
  return PRESET_TITLES.filter(title => title.category === category);
};
