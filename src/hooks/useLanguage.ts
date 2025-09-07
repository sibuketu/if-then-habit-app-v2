import { useMemo } from 'react';
import { translations } from '../i18n/translations';

type Language = 'ja' | 'en' | 'fr' | 'de' | 'zh';

export const useLanguage = () => {
  // ブラウザの言語設定を取得（優先順位: French → German → English → Japanese → Chinese → Other）
  const getBrowserLanguage = (): Language => {
    const browserLang = navigator.language.toLowerCase();
    
    if (browserLang.startsWith('fr')) return 'fr';
    if (browserLang.startsWith('de')) return 'de';
    if (browserLang.startsWith('en')) return 'en';
    if (browserLang.startsWith('ja')) return 'ja';
    if (browserLang.startsWith('zh')) return 'zh';
    
    return 'ja'; // デフォルトは日本語
  };

  const currentLanguage = getBrowserLanguage();

  const t = useMemo(() => {
    return (key: string): string => {
      const keys = key.split('.');
      let value: any = translations[currentLanguage];
      
      for (const k of keys) {
        value = value?.[k];
      }
      
      return value || key;
    };
  }, [currentLanguage]);

  return { t, language: currentLanguage };
};