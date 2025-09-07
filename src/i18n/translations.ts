export type Language = 'fr' | 'de' | 'en' | 'ja' | 'zh' | 'other';

export interface Translations {
  app: {
    title: string;
    subtitle: string;
  };
  modules: {
    speedrun: string;
    diary: string;
    results: string;
  };
  speedrun: {
    title: string;
    description: string;
  };
  diary: {
    title: string;
    description: string;
  };
  results: {
    title: string;
    description: string;
  };
  // 既存の翻訳も保持
  appTitle: string;
  appSubtitle: string;
  newChain: string;
  settings: string;
  undo: string;
  habitChains: string;
  tapToStart: string;
  speedrunStart: string;
  trigger: string;
  actions: string;
  steps: string;
  close: string;
  timeAttackStart: string;
  createHabitChain: string;
  ifTrigger: string;
  ifTriggerPlaceholder: string;
  ifSectionDescription: string;
  ifSectionPoint1: string;
  ifSectionPoint2: string;
  ifSectionPoint3: string;
  ifSectionPoint4: string;
  chainName: string;
  chainNamePlaceholder: string;
  description: string;
  descriptionPlaceholder: string;
  thenActions: string;
  action1: string;
  actionName: string;
  actionNamePlaceholder: string;
  targetTime: string;
  details: string;
  detailsPlaceholder: string;
  timeSettings: string;
  startTime: string;
  endTime: string;
  totalTime: string;
  executeRegularly: string;
  cancel: string;
  create: string;
  settingsTitle: string;
  settingsSubtitle: string;
  chainManagement: string;
  createChainInSettings: string;
  statistics: string;
  created: string;
  executions: string;
  easy: string;
  medium: string;
  hard: string;
  morning: string;
  work: string;
  health: string;
  study: string;
  evening: string;
  hours: string;
  minutes: string;
  days: string;
}

export const translations: Record<Language, Translations> = {
  fr: {
    app: {
      title: 'IF-THEN HABIT',
      subtitle: 'Gamifiez vos habitudes, transformez votre avenir',
    },
    modules: {
      speedrun: 'Speedrun',
      diary: 'Journal',
      results: 'Résultats',
    },
    speedrun: {
      title: 'Speedrun',
      description: 'Maîtrisez vos habitudes avec des défis speedrun !',
    },
    diary: {
      title: 'Journal des Habitudes',
      description: 'Enregistrez votre humeur et vos habitudes aujourd\'hui',
    },
    results: {
      title: 'Analyses',
      description: 'Visualisez votre croissance et vos progrès',
    },
    // ナビゲーション
    appTitle: 'IF-THEN',
    appSubtitle: 'Changez votre vie avec des chaînes d\'habitudes',
    newChain: 'Nouveau',
    settings: 'Paramètres',
    undo: 'Annuler',
    
    // メイン画面
    habitChains: 'Chaînes d\'habitudes',
    tapToStart: 'Appuyez pour commencer le speedrun',
    speedrunStart: 'Commencer le speedrun',
    
    // 習慣チェーン詳細
    trigger: 'Déclencheur',
    actions: 'Actions',
    steps: 'étapes',
    close: 'Fermer',
    timeAttackStart: 'Commencer l\'attaque temporelle',
    
    // 習慣チェーン作成
    createHabitChain: 'Créer une chaîne d\'habitudes',
    ifTrigger: 'Si (déclencheur pour commencer l\'habitude)',
    ifTriggerPlaceholder: 'Ex: quand je me réveille, quand je me sens stressé, quand je rentre à la maison',
    ifSectionDescription: 'À propos de la section Si',
    ifSectionPoint1: '• Définissez la <strong>condition de début</strong> de l\'habitude',
    ifSectionPoint2: '• Entrez au format « quand ~ » ou « si ~ »',
    ifSectionPoint3: '• Il est recommandé de définir une habitude existante comme déclencheur',
    ifSectionPoint4: '• Rendez la condition concrète et exécutable',
    chainName: 'Nom de la chaîne (personnalisable)',
    chainNamePlaceholder: 'Ex: quand je me réveille',
    description: 'Description (optionnel)',
    descriptionPlaceholder: 'Expliquez le but et le contexte de cette chaîne',
    thenActions: 'Alors (~faire)',
    action1: 'Action 1',
    actionName: 'Nom de l\'action',
    actionNamePlaceholder: 'Ex: se brosser les dents',
    targetTime: 'Temps cible',
    details: 'Détails (optionnel)',
    detailsPlaceholder: 'Ex: brosser soigneusement pendant 2 minutes',
    timeSettings: 'Paramètres de temps',
    startTime: 'Heure de début',
    endTime: 'Heure de fin',
    totalTime: 'Temps total',
    executeRegularly: 'Exécuter régulièrement',
    cancel: 'Annuler',
    create: 'Créer',
    
    // 設定
    settingsTitle: 'Paramètres',
    settingsSubtitle: 'Gérer les paramètres de l\'application',
    chainManagement: 'Gestion des chaînes d\'habitudes',
    createChainInSettings: 'Créer une chaîne d\'habitudes',
    statistics: 'Statistiques',
    created: 'Créées',
    executions: 'Exécutions',
    
    // 難易度
    easy: 'FACILE',
    medium: 'MOYEN',
    hard: 'DIFFICILE',
    
    // カテゴリ
    morning: 'Matin',
    work: 'Travail',
    health: 'Santé',
    study: 'Étude',
    evening: 'Soirée',
    
    // 時間単位
    hours: 'heures',
    minutes: 'minutes',
    days: 'jours'
  },
  
  de: {
    app: {
      title: 'IF-THEN HABIT',
      subtitle: 'Gamifizieren Sie Gewohnheiten, transformieren Sie Ihre Zukunft',
    },
    modules: {
      speedrun: 'Speedrun',
      diary: 'Tagebuch',
      results: 'Ergebnisse',
    },
    speedrun: {
      title: 'Speedrun',
      description: 'Meistern Sie Ihre Gewohnheiten mit Speedrun-Herausforderungen!',
    },
    diary: {
      title: 'Gewohnheits-Tagebuch',
      description: 'Notieren Sie heute Ihre Stimmung und Gewohnheiten',
    },
    results: {
      title: 'Analysen',
      description: 'Visualisieren Sie Ihr Wachstum und Ihre Fortschritte',
    },
    // ナビゲーション
    appTitle: 'IF-THEN',
    appSubtitle: 'Verändern Sie Ihr Leben mit Gewohnheitsketten',
    newChain: 'Neu',
    settings: 'Einstellungen',
    undo: 'Rückgängig',
    
    // メイン画面
    habitChains: 'Gewohnheitsketten',
    tapToStart: 'Tippen Sie, um Speedrun zu starten',
    speedrunStart: 'Speedrun starten',
    
    // 習慣チェーン詳細
    trigger: 'Auslöser',
    actions: 'Aktionen',
    steps: 'Schritte',
    close: 'Schließen',
    timeAttackStart: 'Zeitangriff starten',
    
    // 習慣チェーン作成
    createHabitChain: 'Gewohnheitskette erstellen',
    ifTrigger: 'Wenn (Auslöser zum Starten der Gewohnheit)',
    ifTriggerPlaceholder: 'Z.B.: wenn ich aufwache, wenn ich gestresst bin, wenn ich nach Hause komme',
    ifSectionDescription: 'Über den Wenn-Bereich',
    ifSectionPoint1: '• Definieren Sie die <strong>Startbedingung</strong> der Gewohnheit',
    ifSectionPoint2: '• Geben Sie im Format « wenn ~ » oder « falls ~ » ein',
    ifSectionPoint3: '• Es wird empfohlen, eine bestehende Gewohnheit als Auslöser zu setzen',
    ifSectionPoint4: '• Machen Sie die Bedingung konkret und ausführbar',
    chainName: 'Kettenname (anpassbar)',
    chainNamePlaceholder: 'Z.B.: wenn ich aufwache',
    description: 'Beschreibung (optional)',
    descriptionPlaceholder: 'Erklären Sie den Zweck und Kontext dieser Kette',
    thenActions: 'Dann (~tun)',
    action1: 'Aktion 1',
    actionName: 'Aktionsname',
    actionNamePlaceholder: 'Z.B.: Zähne putzen',
    targetTime: 'Zielzeit',
    details: 'Details (optional)',
    detailsPlaceholder: 'Z.B.: 2 Minuten gründlich putzen',
    timeSettings: 'Zeiteinstellungen',
    startTime: 'Startzeit',
    endTime: 'Endzeit',
    totalTime: 'Gesamtzeit',
    executeRegularly: 'Regelmäßig ausführen',
    cancel: 'Abbrechen',
    create: 'Erstellen',
    
    // 設定
    settingsTitle: 'Einstellungen',
    settingsSubtitle: 'App-Einstellungen verwalten',
    chainManagement: 'Gewohnheitsketten-Verwaltung',
    createChainInSettings: 'Gewohnheitskette erstellen',
    statistics: 'Statistiken',
    created: 'Erstellt',
    executions: 'Ausführungen',
    
    // 難易度
    easy: 'EINFACH',
    medium: 'MITTEL',
    hard: 'SCHWER',
    
    // カテゴリ
    morning: 'Morgen',
    work: 'Arbeit',
    health: 'Gesundheit',
    study: 'Studium',
    evening: 'Abend',
    
    // 時間単位
    hours: 'Stunden',
    minutes: 'Minuten',
    days: 'Tage'
  },
  
  en: {
    app: {
      title: 'IF-THEN HABIT',
      subtitle: 'Gamify habits, transform your future',
    },
    modules: {
      speedrun: 'Speedrun',
      diary: 'Diary',
      results: 'Results',
    },
    speedrun: {
      title: 'Speedrun',
      description: 'Master your habits with speedrun challenges!',
    },
    diary: {
      title: 'Habit Diary',
      description: 'Record your mood and habits today',
    },
    results: {
      title: 'Analytics',
      description: 'Visualize your growth and progress',
    },
    // ナビゲーション
    appTitle: 'IF-THEN',
    appSubtitle: 'Change your life with habit chains',
    newChain: 'New',
    settings: 'Settings',
    undo: 'Undo',
    
    // メイン画面
    habitChains: 'Habit Chains',
    tapToStart: 'Tap to start speedrunning',
    speedrunStart: 'Start Speedrun',
    
    // 習慣チェーン詳細
    trigger: 'Trigger',
    actions: 'Actions',
    steps: 'steps',
    close: 'Close',
    timeAttackStart: 'Start Time Attack',
    
    // 習慣チェーン作成
    createHabitChain: 'Create Habit Chain',
    ifTrigger: 'If (trigger to start habit)',
    ifTriggerPlaceholder: 'Ex: when I wake up, when I feel stressed, when I get home',
    ifSectionDescription: 'About the If section',
    ifSectionPoint1: '• Set the <strong>start condition</strong> of the habit',
    ifSectionPoint2: '• Enter in the format "when ~" or "if ~"',
    ifSectionPoint3: '• It is recommended to set an existing habit as a trigger',
    ifSectionPoint4: '• Make the condition concrete and executable',
    chainName: 'Chain Name (customizable)',
    chainNamePlaceholder: 'Ex: when I wake up',
    description: 'Description (optional)',
    descriptionPlaceholder: 'Explain the purpose and context of this chain',
    thenActions: 'Then (~do)',
    action1: 'Action 1',
    actionName: 'Action Name',
    actionNamePlaceholder: 'Ex: brush teeth',
    targetTime: 'Target Time',
    details: 'Details (optional)',
    detailsPlaceholder: 'Ex: brush thoroughly for 2 minutes',
    timeSettings: 'Time Settings',
    startTime: 'Start Time',
    endTime: 'End Time',
    totalTime: 'Total Time',
    executeRegularly: 'Execute regularly',
    cancel: 'Cancel',
    create: 'Create',
    
    // 設定
    settingsTitle: 'Settings',
    settingsSubtitle: 'Manage app settings',
    chainManagement: 'Habit Chain Management',
    createChainInSettings: 'Create Habit Chain',
    statistics: 'Statistics',
    created: 'Created',
    executions: 'Executions',
    
    // 難易度
    easy: 'EASY',
    medium: 'MEDIUM',
    hard: 'HARD',
    
    // カテゴリ
    morning: 'Morning',
    work: 'Work',
    health: 'Health',
    study: 'Study',
    evening: 'Evening',
    
    // 時間単位
    hours: 'hours',
    minutes: 'minutes',
    days: 'days'
  },
  
  ja: {
    app: {
      title: 'IF-THEN HABIT',
      subtitle: '習慣をゲーム化して、未来を変える',
    },
    modules: {
      speedrun: 'タイムアタック',
      diary: '日記',
      results: '結果',
    },
    speedrun: {
      title: 'タイムアタック',
      description: '習慣をスピードランで攻略しよう！',
    },
    diary: {
      title: '習慣日記',
      description: '今日の気分と習慣を記録しよう',
    },
    results: {
      title: '結果分析',
      description: 'あなたの成長を可視化しよう',
    },
    // ナビゲーション
    appTitle: 'IF-THEN',
    appSubtitle: '習慣チェーンで人生を変える',
    newChain: '新規作成',
    settings: '設定',
    undo: '戻る',
    
    // メイン画面
    habitChains: '習慣チェーン',
    tapToStart: 'タップしてタイムアタックを開始',
    speedrunStart: 'スピードラン開始',
    
    // 習慣チェーン詳細
    trigger: 'トリガー',
    actions: 'アクション',
    steps: 'ステップ',
    close: '閉じる',
    timeAttackStart: 'タイムアタック開始',
    
    // 習慣チェーン作成
    createHabitChain: '習慣チェーンを作成',
    ifTrigger: 'If (習慣を開始するトリガー)',
    ifTriggerPlaceholder: '例: 朝起きたら、ストレスを感じたら、帰宅したら',
    ifSectionDescription: 'Ifセクションについて',
    ifSectionPoint1: '• <strong>習慣の開始条件</strong>を設定します',
    ifSectionPoint2: '• 「〜したら」「〜になったら」の形式で入力してください',
    ifSectionPoint3: '• 既存の習慣をトリガーとして設定することをお勧めします',
    ifSectionPoint4: '• 具体的で実行可能な条件にしましょう',
    chainName: 'チェーン名 (カスタマイズ可能)',
    chainNamePlaceholder: '例: 朝起きたら',
    description: '説明 (任意)',
    descriptionPlaceholder: 'このチェーンの目的や背景を説明',
    thenActions: 'それでは (~する)',
    action1: 'アクション1',
    actionName: 'アクション名',
    actionNamePlaceholder: '例: 歯磨き',
    targetTime: '目標所要時間',
    details: '詳細 (任意)',
    detailsPlaceholder: '例: 2分間しっかり磨く',
    timeSettings: '時間設定',
    startTime: '開始時刻',
    endTime: '終了時刻',
    totalTime: '合計時間',
    executeRegularly: '定期的に実行する',
    cancel: 'キャンセル',
    create: '作成',
    
    // 設定
    settingsTitle: '設定',
    settingsSubtitle: 'アプリの設定を管理',
    chainManagement: '習慣チェーン管理',
    createChainInSettings: '習慣チェーンを作成',
    statistics: '統計',
    created: '作成済み',
    executions: '実行回数',
    
    // 難易度
    easy: 'EASY',
    medium: 'MEDIUM',
    hard: 'HARD',
    
    // カテゴリ
    morning: '朝',
    work: '仕事',
    health: '健康',
    study: '学習',
    evening: '夜',
    
    // 時間単位
    hours: '時間',
    minutes: '分',
    days: '日'
  },
  
  zh: {
    app: {
      title: 'IF-THEN HABIT',
      subtitle: '游戏化习惯，改变你的未来',
    },
    modules: {
      speedrun: '速通',
      diary: '日记',
      results: '结果',
    },
    speedrun: {
      title: '速通',
      description: '通过速通挑战掌握你的习惯！',
    },
    diary: {
      title: '习惯日记',
      description: '记录你今天的心情和习惯',
    },
    results: {
      title: '分析',
      description: '可视化你的成长和进步',
    },
    // ナビゲーション
    appTitle: 'IF-THEN',
    appSubtitle: '用习惯链改变生活',
    newChain: '新建',
    settings: '设置',
    undo: '撤销',
    
    // メイン画面
    habitChains: '习惯链',
    tapToStart: '点击开始竞速',
    speedrunStart: '开始竞速',
    
    // 習慣チェーン詳細
    trigger: '触发器',
    actions: '行动',
    steps: '步骤',
    close: '关闭',
    timeAttackStart: '开始时间攻击',
    
    // 習慣チェーン作成
    createHabitChain: '创建习惯链',
    ifTrigger: '如果（开始习惯的触发器）',
    ifTriggerPlaceholder: '例：当我醒来时，当我感到压力时，当我回家时',
    ifSectionDescription: '关于如果部分',
    ifSectionPoint1: '• 设置习惯的<strong>开始条件</strong>',
    ifSectionPoint2: '• 以"当~时"或"如果~"的格式输入',
    ifSectionPoint3: '• 建议将现有习惯设为触发器',
    ifSectionPoint4: '• 使条件具体且可执行',
    chainName: '链名称（可自定义）',
    chainNamePlaceholder: '例：当我醒来时',
    description: '描述（可选）',
    descriptionPlaceholder: '解释此链的目的和背景',
    thenActions: '那么（~做）',
    action1: '行动1',
    actionName: '行动名称',
    actionNamePlaceholder: '例：刷牙',
    targetTime: '目标时间',
    details: '详情（可选）',
    detailsPlaceholder: '例：认真刷2分钟',
    timeSettings: '时间设置',
    startTime: '开始时间',
    endTime: '结束时间',
    totalTime: '总时间',
    executeRegularly: '定期执行',
    cancel: '取消',
    create: '创建',
    
    // 設定
    settingsTitle: '设置',
    settingsSubtitle: '管理应用设置',
    chainManagement: '习惯链管理',
    createChainInSettings: '创建习惯链',
    statistics: '统计',
    created: '已创建',
    executions: '执行次数',
    
    // 難易度
    easy: '简单',
    medium: '中等',
    hard: '困难',
    
    // カテゴリ
    morning: '早晨',
    work: '工作',
    health: '健康',
    study: '学习',
    evening: '晚上',
    
    // 時間単位
    hours: '小时',
    minutes: '分钟',
    days: '天'
  },
  
  other: {
    app: {
      title: 'IF-THEN HABIT',
      subtitle: 'Gamify habits, transform your future',
    },
    modules: {
      speedrun: 'Speedrun',
      diary: 'Diary',
      results: 'Results',
    },
    speedrun: {
      title: 'Speedrun',
      description: 'Master your habits with speedrun challenges!',
    },
    diary: {
      title: 'Habit Diary',
      description: 'Record your mood and habits today',
    },
    results: {
      title: 'Analytics',
      description: 'Visualize your growth and progress',
    },
    // デフォルト（英語）
    appTitle: 'IF-THEN',
    appSubtitle: 'Change your life with habit chains',
    newChain: 'New',
    settings: 'Settings',
    undo: 'Undo',
    habitChains: 'Habit Chains',
    tapToStart: 'Tap to start speedrunning',
    speedrunStart: 'Start Speedrun',
    trigger: 'Trigger',
    actions: 'Actions',
    steps: 'steps',
    close: 'Close',
    timeAttackStart: 'Start Time Attack',
    createHabitChain: 'Create Habit Chain',
    ifTrigger: 'If (trigger to start habit)',
    ifTriggerPlaceholder: 'Ex: when I wake up, when I feel stressed, when I get home',
    ifSectionDescription: 'About the If section',
    ifSectionPoint1: '• Set the <strong>start condition</strong> of the habit',
    ifSectionPoint2: '• Enter in the format "when ~" or "if ~"',
    ifSectionPoint3: '• It is recommended to set an existing habit as a trigger',
    ifSectionPoint4: '• Make the condition concrete and executable',
    chainName: 'Chain Name (customizable)',
    chainNamePlaceholder: 'Ex: when I wake up',
    description: 'Description (optional)',
    descriptionPlaceholder: 'Explain the purpose and context of this chain',
    thenActions: 'Then (~do)',
    action1: 'Action 1',
    actionName: 'Action Name',
    actionNamePlaceholder: 'Ex: brush teeth',
    targetTime: 'Target Time',
    details: 'Details (optional)',
    detailsPlaceholder: 'Ex: brush thoroughly for 2 minutes',
    timeSettings: 'Time Settings',
    startTime: 'Start Time',
    endTime: 'End Time',
    totalTime: 'Total Time',
    executeRegularly: 'Execute regularly',
    cancel: 'Cancel',
    create: 'Create',
    settingsTitle: 'Settings',
    settingsSubtitle: 'Manage app settings',
    chainManagement: 'Habit Chain Management',
    createChainInSettings: 'Create Habit Chain',
    statistics: 'Statistics',
    created: 'Created',
    executions: 'Executions',
    easy: 'EASY',
    medium: 'MEDIUM',
    hard: 'HARD',
    morning: 'Morning',
    work: 'Work',
    health: 'Health',
    study: 'Study',
    evening: 'Evening',
    hours: 'hours',
    minutes: 'minutes',
    days: 'days'
  }
};
