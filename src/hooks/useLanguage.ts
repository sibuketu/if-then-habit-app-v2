import { useState, useEffect } from 'react';
import { Language, translations } from '../i18n/translations';

export const useLanguage = () => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('ja');

  // ブラウザの言語を検出して優先度順に設定
  useEffect(() => {
    const detectLanguage = (): Language => {
      const browserLang = navigator.language.toLowerCase();
      
      // フランス語
      if (browserLang.startsWith('fr')) return 'fr';
      
      // ドイツ語
      if (browserLang.startsWith('de')) return 'de';
      
      // 英語
      if (browserLang.startsWith('en')) return 'en';
      
      // 日本語
      if (browserLang.startsWith('ja')) return 'ja';
      
      // 中国語
      if (browserLang.startsWith('zh')) return 'zh';
      
      // その他（デフォルトは英語）
      return 'other';
    };

    setCurrentLanguage(detectLanguage());
  }, []);

  const t = (key: keyof typeof translations.ja) => {
    return translations[currentLanguage][key] || translations.other[key] || key;
  };

  const changeLanguage = (lang: Language) => {
    setCurrentLanguage(lang);
  };

  return {
    currentLanguage,
    t,
    changeLanguage,
    translations: translations[currentLanguage]
  };
};
