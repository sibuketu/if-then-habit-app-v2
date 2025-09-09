# 習慣トラッカーアプリ - コンポーネント概要

## 📁 プロジェクト構造

```
/workspace/
├── App.tsx                          # メインアプリケーション
├── src/
│   ├── components/
│   │   ├── SidebarNavigation.tsx    # サイドバーナビゲーション
│   │   ├── SpeedrunModule.tsx       # 習慣スピードランモジュール
│   │   ├── DiaryModule.tsx          # 日記モジュール
│   │   ├── ResultsModule.tsx        # リザルトモジュール
│   │   └── screens/                 # 個別画面コンポーネント
│   ├── types/
│   │   └── index.ts                 # 型定義
│   └── utils/                       # ユーティリティ関数
└── package.json                     # 依存関係
```

## 🏗️ 主要コンポーネント

### 1. App.tsx（メインアプリケーション）
```typescript
// 3つのモジュールを管理
type ActiveModule = 'speedrun' | 'diary' | 'results';

// サイドバーナビゲーション + メインコンテンツ
<SidebarNavigation activeModule={activeModule} onModuleChange={handleModuleChange} />
<View style={styles.mainContent}>
  {renderActiveModule()}
</View>
```

### 2. SidebarNavigation.tsx（サイドバーナビゲーション）
```typescript
// 3つのナビゲーションアイテム
const navigationItems = [
  { id: 'speedrun', title: '習慣スピードラン', icon: 'flash', color: '#00ffff' },
  { id: 'diary', title: '日記', icon: 'book', color: '#00ff88' },
  { id: 'results', title: 'リザルト', icon: 'bar-chart', color: '#ff6b6b' }
];

// 設定モーダル
{showSettings && (
  <View style={styles.modalOverlay}>
    <View style={styles.modalContent}>
      {/* 設定オプション */}
    </View>
  </View>
)}
```

### 3. SpeedrunModule.tsx（習慣スピードラン）
```typescript
// 主要な状態
const [sessions, setSessions] = useState<SpeedrunSession[]>([]);
const [currentSession, setCurrentSession] = useState<SpeedrunSession | null>(null);
const [showChainCreator, setShowChainCreator] = useState(false);
const [chainHabits, setChainHabits] = useState<string[]>([]);

// 習慣チェーン作成機能
const addChainHabit = () => {
  if (newChainHabit.trim()) {
    setChainHabits(prev => [...prev, newChainHabit.trim()]);
    setNewChainHabit('');
  }
};
```

### 4. DiaryModule.tsx（日記）
```typescript
// 主要な状態
const [diaryText, setDiaryText] = useState('');
const [mood, setMood] = useState<number | null>(null);
const [savedDiaries, setSavedDiaries] = useState<Array<{
  id: string;
  date: string;
  mood: number;
  text: string;
}>>([]);

// 保存機能
const handleSaveDiary = () => {
  if (!diaryText.trim() || mood === null) return;
  
  const newDiary = {
    id: Date.now().toString(),
    date: new Date().toLocaleDateString('ja-JP'),
    mood: mood,
    text: diaryText.trim(),
  };
  
  setSavedDiaries(prev => [newDiary, ...prev]);
  setShowSuccessMessage(true);
};
```

### 5. ResultsModule.tsx（リザルト）
```typescript
// 主要な状態
const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('week');
const [fadeAnim] = useState(new Animated.Value(1));
const [periodButtonAnim] = useState(new Animated.Value(1));

// 期間選択機能
const handlePeriodChange = (period: 'week' | 'month' | 'year') => {
  // アニメーション効果
  Animated.sequence([
    Animated.timing(periodButtonAnim, {
      toValue: 0.8,
      duration: 100,
      useNativeDriver: true,
    }),
    Animated.timing(periodButtonAnim, {
      toValue: 1,
      duration: 100,
      useNativeDriver: true,
    }),
  ]).start();
  
  setSelectedPeriod(period);
};
```

## 🎨 スタイリング

### 共通スタイル
```typescript
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a', // ダークテーマ
  },
  header: {
    backgroundColor: '#1a1a1a',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    fontFamily: 'Orbitron',
  },
});
```

### カラーパレット
- **背景**: #0a0a0a（メイン）、#1a1a1a（カード）
- **アクセント**: #00ffff（シアン）、#00ff88（グリーン）、#ff6b6b（レッド）
- **テキスト**: #ffffff（メイン）、#666666（プレースホルダー）

## 🔧 技術仕様

### 依存関係
```json
{
  "expo": "~50.0.0",
  "react": "18.2.0",
  "react-native": "0.73.6",
  "react-native-vector-icons": "^10.0.3",
  "zustand": "^5.0.8"
}
```

### 型定義
```typescript
// 習慣スピードランセッション
interface SpeedrunSession {
  id: string;
  habitName: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  completed: boolean;
  predictedMood?: number;
  actualMood?: number;
}

// 習慣タイプ
type HabitType = 'if-then' | 'timed' | 'irregular-avoidance' | 'irregular-execution';
```

## 🐛 現在の問題点

### 1. 状態管理の問題
- サイドバーナビゲーションの状態更新が反映されない
- モジュール間の状態共有が不完全

### 2. イベントハンドラーの問題
- ボタンクリックイベントが正しく処理されない
- アニメーションと状態更新の同期問題

### 3. データ永続化の問題
- ローカルストレージの実装が不完全
- データの保存・読み込みが正常に動作しない

## 🎯 修正が必要な箇所

### 1. App.tsx
- 状態管理の見直し
- モジュール切り替えの正常化

### 2. SidebarNavigation.tsx
- ナビゲーション状態の修正
- 設定モーダルの動作確認

### 3. 各モジュール
- 状態更新の正常化
- データ永続化の実装
- エラーハンドリングの追加

## 📝 Manusさんへの具体的な依頼

現在のアプリは以下の問題があります：

1. **ボタンクリックが反応しない**
   - サイドバーナビゲーションのモジュール切り替え
   - 各モジュール内のボタン操作

2. **画面遷移が正常に動作しない**
   - 状態更新が反映されない
   - コンポーネントの再レンダリング問題

3. **データが保存されない**
   - ローカルストレージの実装が不完全
   - 状態の永続化ができていない

これらの問題を解決して、完全に動作するアプリケーションにしていただきたいです。