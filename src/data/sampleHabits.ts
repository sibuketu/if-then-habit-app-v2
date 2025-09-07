export interface HabitChain {
  id: string;
  name: string;
  description: string;
  trigger: string;
  actions: string[];
  category: 'morning' | 'work' | 'health' | 'study' | 'evening';
  estimatedTime: number; // 分単位
  difficulty: 'easy' | 'medium' | 'hard';
  streak: number;
  lastCompleted?: Date;
}

export const sampleHabitChains: HabitChain[] = [
  {
    id: '1',
    name: '朝起きたら',
    description: '朝起きてから30分で体と心を整える',
    trigger: '朝7時に目覚ましが鳴ったら',
    actions: [
      'ベッドから起き上がる',
      'カーテンを開けて日光を浴びる',
      'コップ1杯の水を飲む',
      '軽いストレッチ（5分）',
      '朝食を食べる'
    ],
    category: 'morning',
    estimatedTime: 30,
    difficulty: 'easy',
    streak: 5,
    lastCompleted: new Date(Date.now() - 24 * 60 * 60 * 1000) // 昨日
  }
];
