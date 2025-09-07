import { Habit } from '../types';

/**
 * 習慣の種類に応じた通知設定のデフォルト値を取得
 */
export const getDefaultNotificationSettings = (
  habitType: 'speedrun' | 'diary' | 'reminder',
  recordType?: 'simple' | 'score-attack' | 'time-attack'
) => {
  const baseSettings = {
    enabled: true,
    time: '09:00',
    days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
  };

  switch (habitType) {
    case 'speedrun':
      return {
        ...baseSettings,
        enabled: true, // 習慣スピードランはデフォルトで通知ON
        type: 'speedrun' as const,
        time: '08:00', // 朝の時間に設定
      };
    
    case 'diary':
      return {
        ...baseSettings,
        enabled: false, // 日記はデフォルトで通知OFF
        type: 'diary' as const,
        time: '21:00', // 夜の時間に設定
      };
    
    case 'reminder':
      return {
        ...baseSettings,
        enabled: true,
        type: 'reminder' as const,
        time: '10:00',
      };
    
    default:
      return {
        ...baseSettings,
        enabled: true,
        type: 'reminder' as const,
      };
  }
};

/**
 * 習慣の記録タイプに応じた通知設定を取得
 */
export const getNotificationSettingsByRecordType = (
  recordType: 'simple' | 'score-attack' | 'time-attack'
) => {
  switch (recordType) {
    case 'time-attack':
      return getDefaultNotificationSettings('speedrun');
    
    case 'score-attack':
      return getDefaultNotificationSettings('speedrun');
    
    case 'simple':
    default:
      return getDefaultNotificationSettings('reminder');
  }
};

/**
 * 習慣作成時のデフォルト通知設定を適用
 */
export const applyDefaultNotificationSettings = (habit: Partial<Habit>): Partial<Habit> => {
  // 既に通知設定がある場合は上書きしない
  if (habit.notificationSettings) {
    return habit;
  }

  // 記録タイプに基づいて通知設定を決定
  const recordType = habit.recordType || 'simple';
  const notificationSettings = getNotificationSettingsByRecordType(recordType);

  return {
    ...habit,
    notificationSettings,
  };
};

/**
 * 通知設定の検証
 */
export const validateNotificationSettings = (settings: any) => {
  if (!settings) return false;
  
  return (
    typeof settings.enabled === 'boolean' &&
    (!settings.time || /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(settings.time)) &&
    (!settings.days || Array.isArray(settings.days)) &&
    (!settings.type || ['speedrun', 'diary', 'reminder'].includes(settings.type))
  );
};
