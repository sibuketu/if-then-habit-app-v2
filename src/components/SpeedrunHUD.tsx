import React, { useState, useEffect } from 'react';
import { RotateCcw } from 'lucide-react';
import { SpeedrunData } from '../types/speedrun';

interface SpeedrunHUDProps {
  data: SpeedrunData;
  onBack?: () => void;
}

const SpeedrunHUD: React.FC<SpeedrunHUDProps> = ({ data, onBack }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [currentSplit, setCurrentSplit] = useState(0);
  const [segmentTimes, setSegmentTimes] = useState<number[]>([]);

  // シンプルなタイマー
  useEffect(() => {
    let interval: number;
    
    if (isRunning && startTime) {
      interval = window.setInterval(() => {
        setCurrentTime(Date.now() - startTime);
      }, 16); // 約60fpsで更新
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isRunning, startTime]);

  const startRun = () => {
    const now = Date.now();
    setStartTime(now);
    setIsRunning(true);
    setCurrentTime(0);
    setCurrentSplit(0);
    setSegmentTimes([]);
  };

  const stopRun = () => {
    setIsRunning(false);
  };

  const resetRun = () => {
    setIsRunning(false);
    setStartTime(null);
    setCurrentTime(0);
    setCurrentSplit(0);
    setSegmentTimes([]);
  };

  const nextSplit = () => {
    if (currentSplit < data.splits.length - 1) {
      // 独立したセグメント時間を計算（前のセグメント開始時からの経過時間）
      const segmentStartTime = currentSplit === 0 ? 0 : 
        segmentTimes.slice(0, currentSplit).reduce((sum, time) => sum + time, 0);
      const segmentTime = currentTime - segmentStartTime;
      
      const newSegmentTimes = [...segmentTimes, segmentTime];
      setSegmentTimes(newSegmentTimes);
      setCurrentSplit(currentSplit + 1);
    } else {
      setIsRunning(false);
    }
  };

  const formatTime = (ms: number | null): string => {
    if (ms === null || ms < 0) return '—';
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = Math.floor((ms % 1000) / 10); // 10ミリ秒単位（0-99）
    
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`;
  };

  const formatDelta = (current: number, target: number | null): string => {
    if (!target) return '—';
    const delta = current - target;
    const sign = delta >= 0 ? '+' : '';
    return `${sign}${formatTime(Math.abs(delta))}`;
  };

  const getDeltaColor = (current: number, target: number | null): string => {
    if (!target) return 'text-gray-500';
    const delta = current - target;
    if (delta < 0) return 'text-green-400'; // 目標より速い
    if (delta > 0) return 'text-red-400';   // 目標より遅い
    return 'text-gray-400';                 // 同じ
  };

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
        <div className="bg-black/98 backdrop-blur-xl p-6 border-b-2 border-cyan-500/70 shadow-2xl shadow-cyan-500/30">
                  <div className="flex items-center justify-between">
            <div>
                              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent tracking-widest animate-pulse drop-shadow-lg font-orbitron">
                  {data.title}
                </h1>
                <p className="text-cyan-200 text-sm tracking-wide drop-shadow-md font-rajdhani">{data.rules}</p>
            </div>
            <div className="flex items-center gap-3">
              {onBack && (
                <button
                  onClick={onBack}
                  className="px-3 py-2 bg-gradient-to-r from-red-600 via-orange-600 to-red-700 hover:from-red-700 hover:via-orange-700 hover:to-red-800 text-white rounded-lg border-2 border-red-400/70 text-xs transition-all duration-300 flex items-center gap-2 shadow-lg shadow-red-500/30 hover:shadow-red-500/50 transform hover:scale-105 font-rajdhani"
                  title="戻る"
                >
                  <RotateCcw className="w-4 h-4 animate-spin" />
                  戻る
                </button>
              )}
              <div className="text-sm text-cyan-300 font-rajdhani bg-black/20 px-3 py-1 rounded-lg border border-cyan-400/30">Run #{1}</div>
            </div>
          </div>
        </div>

        {/* スプリット一覧 */}
        <div className="p-6 space-y-2 max-h-96 overflow-y-auto">
        {data.splits.map((split, index) => {
          // 各セグメントの独立した時間を計算
          let segmentTime: number | null = null;
          
          if (index < segmentTimes.length) {
            // 完了したセグメント: 記録された時間
            segmentTime = segmentTimes[index];
          } else if (index === currentSplit && isRunning) {
            // 現在のセグメント: 前のセグメント開始時からの経過時間
            const segmentStartTime = index === 0 ? 0 : 
              segmentTimes.slice(0, index).reduce((sum, time) => sum + time, 0);
            segmentTime = currentTime - segmentStartTime;
          }
          
          const pbSegmentMs = split.pbSegmentMs;
          const isCurrent = index === currentSplit && isRunning;
          const isCompleted = index < currentSplit;
          
          return (
            <div
              key={index}
              className={`flex items-center justify-between p-5 rounded-xl transition-all duration-300 backdrop-blur-md ${
                isCurrent 
                  ? 'bg-gradient-to-r from-cyan-900/60 to-blue-900/60 border-2 border-cyan-500/70 shadow-xl shadow-cyan-500/30' 
                  : isCompleted 
                  ? 'bg-gradient-to-r from-green-900/40 to-emerald-900/40 border border-green-500/30' 
                  : 'bg-gradient-to-r from-gray-900/40 to-gray-800/40 border border-gray-600/30'
              }`}
            >
              {/* 左側: 区間名 */}
              <div className="flex items-center gap-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 shadow-lg ${
                  isCurrent 
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 border-cyan-400 shadow-cyan-500/50' 
                    : isCompleted 
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 border-green-400 shadow-green-500/50' 
                    : 'bg-gradient-to-r from-gray-600 to-gray-700 border-gray-500'
                }`}>
                  {index + 1}
                </div>
                <span className={`font-bold text-lg tracking-wide drop-shadow-md ${
                  isCurrent ? 'text-cyan-200' : 'text-white'
                }`}>
                  {split.name}
                </span>
              </div>

              {/* 右側: 差分、区間経過、目標タイム */}
              <div className="flex items-center gap-6">
                {/* 差分 */}
                <div className={`text-base font-bold tabular-nums drop-shadow-md ${
                  getDeltaColor(segmentTime || 0, pbSegmentMs)
                }`}>
                  {isCurrent ? '—' : formatDelta(segmentTime || 0, pbSegmentMs)}
                </div>
                
                {/* 区間経過 */}
                <div className="text-base tabular-nums text-white font-bold drop-shadow-md">
                  {formatTime(segmentTime)}
                </div>

                {/* 目標タイム */}
                <div className="text-base tabular-nums text-cyan-300 font-bold drop-shadow-md">
                  {pbSegmentMs ? formatTime(pbSegmentMs) : '—'}
                </div>
              </div>
            </div>
          );
        })}
      </div>

        {/* フッター: 総合タイム */}
        <div className="fixed bottom-0 left-0 right-0 bg-black/95 backdrop-blur-xl p-6 border-t-2 border-cyan-500/70 shadow-2xl shadow-cyan-500/30">
        <div className="flex items-center justify-between">
          {/* 総合タイム */}
          <div className="text-center">
            <div className="text-4xl font-bold tabular-nums bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent drop-shadow-lg font-orbitron">
              {formatTime(isRunning ? currentTime : null)}
            </div>
            <div className="text-sm font-bold tabular-nums text-cyan-300 font-rajdhani">
              —
            </div>
          </div>

          {/* 目標タイムとの差 */}
          <div className="text-right">
            <div className="text-sm text-cyan-300 font-rajdhani drop-shadow-md">目標タイムとの差</div>
            <div className="text-base font-bold tabular-nums text-cyan-200 drop-shadow-md">
              —
            </div>
          </div>

          {/* 項目時間（現在のセグメント） */}
          <div className="text-right">
            <div className="text-sm text-cyan-300 font-rajdhani drop-shadow-md">項目時間</div>
            <div className="text-base font-bold tabular-nums text-white drop-shadow-md">
              {currentSplit < data.splits.length ? (() => {
                if (currentSplit < segmentTimes.length) {
                  // 完了したセグメント: 記録された時間
                  return formatTime(segmentTimes[currentSplit]);
                } else if (isRunning) {
                  // 現在のセグメント: 前のセグメント開始時からの経過時間
                  const segmentStartTime = currentSplit === 0 ? 0 : 
                    segmentTimes.slice(0, currentSplit).reduce((sum, time) => sum + time, 0);
                  return formatTime(currentTime - segmentStartTime);
                }
                return '—';
              })() : '—'}
            </div>
          </div>

          {/* 目標タイム */}
          <div className="text-right">
            <div className="text-sm text-cyan-300 font-rajdhani drop-shadow-md">目標タイム</div>
            <div className="text-base font-bold tabular-nums text-cyan-300 drop-shadow-md">
              {currentSplit < data.splits.length && data.splits[currentSplit].pbSegmentMs ? formatTime(data.splits[currentSplit].pbSegmentMs) : '—'}
            </div>
          </div>
        </div>
      </div>

        {/* 操作ボタン */}
        <div className="fixed bottom-24 left-1/2 transform -translate-x-1/2 flex gap-6">
          {!isRunning ? (
            <button
              onClick={startRun}
              className="px-8 py-4 bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 hover:from-green-700 hover:via-emerald-700 hover:to-green-800 text-white rounded-xl font-bold text-lg transition-all duration-300 flex items-center gap-2 shadow-2xl shadow-green-500/40 hover:shadow-green-500/60 transform hover:scale-105 font-rajdhani border-2 border-green-400/70"
            >
              <span className="text-xl">▶</span>
              Start
            </button>
          ) : (
            <button
              onClick={nextSplit}
              className="px-8 py-4 bg-gradient-to-r from-cyan-600 via-blue-600 to-cyan-700 hover:from-cyan-700 hover:via-blue-700 hover:to-cyan-800 text-white rounded-xl font-bold text-lg transition-all duration-300 flex items-center gap-2 shadow-2xl shadow-cyan-500/40 hover:shadow-cyan-500/60 transform hover:scale-105 font-rajdhani border-2 border-cyan-400/70"
            >
              <span className="text-xl">⏱</span>
              Split
            </button>
          )}

          <button
            onClick={stopRun}
            className="px-8 py-4 bg-gradient-to-r from-yellow-600 via-orange-600 to-yellow-700 hover:from-yellow-700 hover:via-orange-700 hover:to-yellow-800 text-white rounded-xl font-bold text-lg transition-all duration-300 flex items-center gap-2 shadow-2xl shadow-yellow-500/40 hover:shadow-yellow-500/60 transform hover:scale-105 font-rajdhani border-2 border-yellow-400/70"
          >
            <span className="text-xl">⏸</span>
            Stop
          </button>

          <button
            onClick={resetRun}
            className="px-8 py-4 bg-gradient-to-r from-red-600 via-pink-600 to-red-700 hover:from-red-700 hover:via-pink-700 hover:to-red-800 text-white rounded-xl font-bold text-lg transition-all duration-300 flex items-center gap-2 shadow-2xl shadow-red-500/40 hover:shadow-red-500/60 transform hover:scale-105 font-rajdhani border-2 border-red-400/70"
          >
            <span className="text-xl">🔄</span>
            Reset
          </button>
        </div>

        {/* ホットキー表示 */}
        <div className="fixed top-6 right-6 text-sm text-cyan-300 font-rajdhani bg-black/20 px-4 py-2 rounded-lg border border-cyan-400/30 drop-shadow-md">
          <div className="font-bold mb-1">実行中: {data.title}</div>
          <div className="font-bold">Space: Start/Split</div>
          <div className="font-bold">R: Reset</div>
        </div>
      </div>
    </div>
  );
};

export default SpeedrunHUD;
