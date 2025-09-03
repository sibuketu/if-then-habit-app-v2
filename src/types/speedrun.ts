export interface Split {
  id: string;
  name: string;
  pbSegmentMs: number | null;
  bestSegmentMs: number | null;
}

export interface SpeedrunData {
  title: string;
  rules: string;
  splits: Split[];
  pbTotalMs: number | null;
}

export type RunStatus = 'idle' | 'running' | 'paused' | 'finished';

export interface RunState {
  status: RunStatus;
  currentIndex: number;
  segmentStarts: number[];
  segmentTimesMs: (number | null)[];
  pausedAccumMs: number;
  startedAt: number | null;
  lastPauseAt: number | null;
}

export interface SpeedrunSettings {
  theme: 'light' | 'dark';
  fontScale: number;
  colorSet: string;
  hotkeys: boolean;
  showDecimals: boolean;
  showPaceBar: boolean;
  flashOnGold: boolean;
  deltaOpacityByMagnitude: boolean;
}

export interface SegmentDisplay {
  name: string;
  index: number;
  isCurrent: boolean;
  isCompleted: boolean;
  segmentTimeMs: number | null;
  segmentDeltaMs: number | null;
  isGold: boolean;
  isBest: boolean;
}

export interface TotalDisplay {
  totalTimeMs: number | null;
  totalDeltaMs: number | null;
  previousSegmentDeltaMs: number | null;
}

export type DeltaClass = 'ahead' | 'behind' | 'even' | 'gold' | 'na';

export const formatTime = (ms: number | null, showDecimals = false): string => {
  if (ms === null || ms < 0 || ms > 999999999) return '—';
  
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const milliseconds = Math.floor((ms % 1000) / 10);
  
  if (showDecimals) {
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`;
  } else {
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
};

export const formatDelta = (deltaMs: number | null, showDecimals = false): string => {
  if (deltaMs === null) return '—';
  
  const absMs = Math.abs(deltaMs);
  const sign = deltaMs >= 0 ? '+' : '-';
  
  // ゼロ許容: |delta| ≤ 5ms → even
  if (absMs <= 5) return '±0:00.00';
  
  return `${sign}${formatTime(absMs, showDecimals)}`;
};

export const getDeltaClass = (deltaMs: number | null, isGold = false): DeltaClass => {
  if (deltaMs === null) return 'na';
  if (isGold) return 'gold';
  if (Math.abs(deltaMs) <= 5) return 'even';
  return deltaMs > 0 ? 'behind' : 'ahead';
};

export const getDeltaSymbol = (deltaClass: DeltaClass): string => {
  switch (deltaClass) {
    case 'ahead': return '▼';
    case 'behind': return '▲';
    case 'even': return '≈';
    case 'gold': return '★';
    case 'na': return '—';
  }
};
