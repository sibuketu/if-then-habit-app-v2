import { SpeedrunData } from '../types/speedrun';

export const sampleSpeedrunData: SpeedrunData = {
  title: "習慣チェーン Any%",
  rules: "If-Then Planning",
  splits: [
    {
      id: "s1",
      name: "朝の活力ルーティン",
      pbSegmentMs: 1800000, // 30分
      bestSegmentMs: 1750000
    },
    {
      id: "s2", 
      name: "集中力アップワーク",
      pbSegmentMs: 600000, // 10分
      bestSegmentMs: 580000
    },
    {
      id: "s3",
      name: "夜のリラックスタイム", 
      pbSegmentMs: 1500000, // 25分
      bestSegmentMs: 1450000
    },
    {
      id: "s4",
      name: "学習セッション",
      pbSegmentMs: 900000, // 15分
      bestSegmentMs: 870000
    },
    {
      id: "s5",
      name: "健康管理チェック",
      pbSegmentMs: 1200000, // 20分
      bestSegmentMs: 1150000
    }
  ],
  pbTotalMs: 6000000 // 100分
};
