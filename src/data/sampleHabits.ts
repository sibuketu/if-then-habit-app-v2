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
  },
  {
    id: '2',
    name: 'デスクに座ったら',
    description: '仕事の前に集中力を高める',
    trigger: 'デスクに座ったら',
    actions: [
      '机の上を整理整頓',
      '今日のタスクを3つ書き出す',
      '深呼吸を3回',
      '集中用の音楽をかける',
      '25分タイマーをセット'
    ],
    category: 'work',
    estimatedTime: 10,
    difficulty: 'medium',
    streak: 12,
    lastCompleted: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2日前
  },
  {
    id: '3',
    name: '夜9時になったら',
    description: '質の良い睡眠のための準備',
    trigger: '夜9時になったら',
    actions: [
      'スマートフォンを機内モードにする',
      '部屋の明かりを暗くする',
      '温かい飲み物を飲む',
      '軽い読書（15分）',
      '翌日の準備をする'
    ],
    category: 'evening',
    estimatedTime: 25,
    difficulty: 'easy',
    streak: 8,
    lastCompleted: new Date(Date.now() - 12 * 60 * 60 * 1000) // 12時間前
  },
  {
    id: '4',
    name: '新しい技術を学び始めるとき',
    description: '効率的な学習のための準備',
    trigger: '新しい技術を学び始めるとき',
    actions: [
      '学習目標を明確にする',
      '必要な資料を準備',
      '集中できる環境を作る',
      'ポモドーロタイマーをセット',
      'メモ用のノートを開く'
    ],
    category: 'study',
    estimatedTime: 15,
    difficulty: 'medium',
    streak: 3,
    lastCompleted: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) // 3日前
  },
  {
    id: '5',
    name: '夕食後30分経ったら',
    description: '日々の健康状態を確認',
    trigger: '夕食後30分経ったら',
    actions: [
      '今日の歩数をチェック',
      '水分摂取量を記録',
      '軽い運動（10分）',
      '明日の運動計画を立てる',
      '健康記録を更新'
    ],
    category: 'health',
    estimatedTime: 20,
    difficulty: 'hard',
    streak: 15,
    lastCompleted: new Date(Date.now() - 6 * 60 * 60 * 1000) // 6時間前
  }
];
