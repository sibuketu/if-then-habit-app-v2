// 電球アイコン説明と習慣設定テクニック集のデータ

export interface HelpContent {
  id: string;
  title: string;
  friendlyDescription: string;
  academicDescription: string;
  category: 'habit-type' | 'technique' | 'feature';
}

export interface HabitTechnique {
  id: string;
  title: string;
  description: string;
  example: string;
  theory?: string;
  category: 'trigger' | 'reward' | 'environment' | 'planning' | 'tracking';
}

// 電球アイコン説明のコンテンツ
export const helpContent: HelpContent[] = [
  {
    id: 'if-then',
    title: 'If-Then プランニング',
    friendlyDescription: '「もし〜なら、〜する」という形で習慣を設定する方法です。特定の状況や時間になったら、自動的に行動を起こせるようになります。',
    academicDescription: 'If-Then プランニングは、Gollwitzer (1999) によって提唱された実行意図（implementation intention）の一種です。状況的キューと行動を結びつけることで、自動的な行動開始を促進し、意志力の消費を削減します。',
    category: 'habit-type',
  },
  {
    id: 'timed',
    title: '時間指定型習慣',
    friendlyDescription: '特定の時間に習慣を実行する設定です。毎日同じ時間に行動することで、体内時計と連動して習慣化しやすくなります。',
    academicDescription: '時間指定型習慣は、時間的キュー（temporal cue）を利用した習慣形成手法です。Circadian rhythm（概日リズム）と連動することで、行動の自動化を促進し、習慣の強度を高めます。',
    category: 'habit-type',
  },
  {
    id: 'irregular-avoidance',
    title: '不規則回避型習慣',
    friendlyDescription: '避けたい行動や状況を避けるための習慣です。ネガティブな行動パターンを断ち切るのに効果的です。',
    academicDescription: '不規則回避型習慣は、行動抑制（response inhibition）と代替行動（alternative behavior）の組み合わせによる習慣形成手法です。負の強化（negative reinforcement）の原理を応用しています。',
    category: 'habit-type',
  },
  {
    id: 'irregular-execution',
    title: '不規則実行型習慣',
    friendlyDescription: '不定期に発生する状況に対応する習慣です。予期しない出来事にも柔軟に対応できるようになります。',
    academicDescription: '不規則実行型習慣は、状況的柔軟性（situational flexibility）と適応的行動（adaptive behavior）を重視した習慣形成手法です。環境の変化に対応するためのメタ認知スキルを向上させます。',
    category: 'habit-type',
  },
  {
    id: 'mood-tracking',
    title: '気分トラッキング',
    friendlyDescription: '習慣実行前後の気分を記録することで、自分の心理的バイアスを認識し、習慣化のハードルを下げる機能です。',
    academicDescription: '気分トラッキングは、認知バイアス（cognitive bias）の可視化と修正を目的とした行動変容技法です。Affective forecasting（感情予測）の精度向上により、行動の心理的障壁を軽減します。',
    category: 'feature',
  },
];

// 習慣設定テクニック集
export const habitTechniques: HabitTechnique[] = [
  {
    id: 'small-steps',
    title: 'スモールステップ',
    description: '大きな目標を小さな行動に分解し、段階的に習慣を構築する方法',
    example: '「毎日30分運動する」→「毎日5分ストレッチする」→「毎日10分ウォーキングする」',
    theory: '行動の複雑性を下げることで、実行可能性を高め、成功体験を積み重ねることができます。',
    category: 'planning',
  },
  {
    id: 'trigger-setting',
    title: 'トリガー設定',
    description: '特定の状況や時間を行動のきっかけとして設定する方法',
    example: '「朝7時に目覚ましが鳴ったら、ベッドから出る」',
    theory: '環境的キューと行動を結びつけることで、自動的な行動開始を促進します。',
    category: 'trigger',
  },
  {
    id: 'reward-setting',
    title: 'ご褒美設定',
    description: '習慣実行後に自分にご褒美を与えることで、行動を強化する方法',
    example: '「読書を30分したら、好きな音楽を聴く」',
    theory: '正の強化（positive reinforcement）により、行動の頻度と持続性を向上させます。',
    category: 'reward',
  },
  {
    id: 'environment-design',
    title: '環境整備',
    description: '物理的環境を整えることで、良い習慣を促進し、悪い習慣を抑制する方法',
    example: '「スマートフォンを寝室に置かない」「運動着を目立つ場所に置く」',
    theory: '環境デザインにより、意志力に頼らずに行動を誘発・抑制できます。',
    category: 'environment',
  },
  {
    id: 'habit-stacking',
    title: '習慣スタッキング',
    description: '既存の習慣に新しい習慣を追加する方法',
    example: '「歯磨きをしたら、フロスをする」',
    theory: '既存の習慣チェーンを利用することで、新しい習慣の定着を促進します。',
    category: 'planning',
  },
  {
    id: 'two-minute-rule',
    title: '2分ルール',
    description: '新しい習慣を2分以内で完了できるように設定する方法',
    example: '「毎日読書する」→「毎日2分間本を開く」',
    theory: '行動の開始障壁を最小化し、習慣の初期形成を促進します。',
    category: 'planning',
  },
  {
    id: 'progress-tracking',
    title: '進捗トラッキング',
    description: '習慣の実行状況を記録し、可視化する方法',
    example: 'カレンダーにチェックマークを付ける、アプリで記録する',
    theory: '進捗の可視化により、達成感と継続動機を維持します。',
    category: 'tracking',
  },
  {
    id: 'irregular-planning',
    title: 'イレギュラー対策',
    description: '予期しない状況に対応するための代替行動を事前に計画する方法',
    example: '「残業で遅くなったら、5分間のストレッチをする」',
    theory: '状況的柔軟性を確保することで、習慣の継続性を高めます。',
    category: 'planning',
  },
];

// カテゴリ別のテクニック取得
export const getTechniquesByCategory = (category: HabitTechnique['category']) => {
  return habitTechniques.filter(technique => technique.category === category);
};

// テクニック検索
export const searchTechniques = (query: string) => {
  const lowerQuery = query.toLowerCase();
  return habitTechniques.filter(technique => 
    technique.title.toLowerCase().includes(lowerQuery) ||
    technique.description.toLowerCase().includes(lowerQuery) ||
    technique.example.toLowerCase().includes(lowerQuery)
  );
};
