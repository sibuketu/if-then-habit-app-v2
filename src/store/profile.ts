import { create } from 'zustand';
import { Profile, TitleOption, PRESET_TITLES } from '../types/profile';

interface ProfileStore {
  profile: Profile | null;
  selectedTitle: TitleOption | null;
  isProfileModalOpen: boolean;
  
  // Actions
  setProfile: (profile: Profile) => void;
  setSelectedTitle: (title: TitleOption) => void;
  updateTitle: (titleId: string, customTitle?: string) => void;
  addExperience: (amount: number) => void;
  addAchievement: (habitId: string) => void;
  openProfileModal: () => void;
  closeProfileModal: () => void;
  
  // Computed
  getLevel: () => number;
  getExperienceToNextLevel: () => number;
  getProgressToNextLevel: () => number;
}

// 経験値計算（行動科学ベース）
const calculateLevel = (experience: number): number => {
  // 指数関数的な成長曲線（行動習慣の定着に基づく）
  return Math.min(10, Math.floor(Math.log(experience + 1) / Math.log(2)) + 1);
};

const calculateExperienceForLevel = (level: number): number => {
  return Math.pow(2, level - 1) - 1;
};

export const useProfileStore = create<ProfileStore>((set, get) => ({
  profile: null,
  selectedTitle: null,
  isProfileModalOpen: false,
  
  setProfile: (profile) => set({ profile }),
  
  setSelectedTitle: (title) => set({ selectedTitle: title }),
  
  updateTitle: (titleId, customTitle) => {
    const { profile } = get();
    if (!profile) return;
    
    const newProfile: Profile = {
      ...profile,
      title: titleId,
      customTitle,
      updatedAt: new Date()
    };
    
    set({ profile: newProfile });
  },
  
  addExperience: (amount) => {
    const { profile } = get();
    if (!profile) return;
    
    const newExperience = profile.experience + amount;
    const newProfile: Profile = {
      ...profile,
      experience: newExperience,
      level: calculateLevel(newExperience),
      updatedAt: new Date()
    };
    
    set({ profile: newProfile });
  },
  
  addAchievement: (habitId) => {
    const { profile } = get();
    if (!profile) return;
    
    if (!profile.achievements.includes(habitId)) {
      const newProfile: Profile = {
        ...profile,
        achievements: [...profile.achievements, habitId],
        updatedAt: new Date()
      };
      
      set({ profile: newProfile });
      // 習慣達成で経験値獲得
      get().addExperience(10);
    }
  },
  
  openProfileModal: () => set({ isProfileModalOpen: true }),
  
  closeProfileModal: () => set({ isProfileModalOpen: false }),
  
  getLevel: () => {
    const { profile } = get();
    return profile ? calculateLevel(profile.experience) : 1;
  },
  
  getExperienceToNextLevel: () => {
    const { profile } = get();
    if (!profile) return 0;
    
    const currentLevel = calculateLevel(profile.experience);
    const nextLevelExp = calculateExperienceForLevel(currentLevel + 1);
    return Math.max(0, nextLevelExp - profile.experience);
  },
  
  getProgressToNextLevel: () => {
    const { profile } = get();
    if (!profile) return 0;
    
    const currentLevel = calculateLevel(profile.experience);
    const currentLevelExp = calculateExperienceForLevel(currentLevel);
    const nextLevelExp = calculateExperienceForLevel(currentLevel + 1);
    const levelRange = nextLevelExp - currentLevelExp;
    const progress = profile.experience - currentLevelExp;
    
    return levelRange > 0 ? (progress / levelRange) * 100 : 0;
  }
}));

// 初期プロフィール作成
export const createInitialProfile = (titleId: string = 'reader'): Profile => {
  return {
    id: 'user-1',
    title: titleId,
    level: 1,
    experience: 0,
    achievements: [],
    createdAt: new Date(),
    updatedAt: new Date()
  };
};
