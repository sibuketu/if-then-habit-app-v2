import React from 'react';
import { useLanguage } from '../hooks/useLanguage';

interface AppInAppSelectorProps {
  activeModule: 'speedrun' | 'diary' | 'results';
  onModuleChange: (module: 'speedrun' | 'diary' | 'results') => void;
}

export const AppInAppSelector: React.FC<AppInAppSelectorProps> = ({
  activeModule,
  onModuleChange,
}) => {
  const { t } = useLanguage();

  const modules = [
    { id: 'speedrun' as const, label: t('modules.speedrun'), icon: '⚡' },
    { id: 'diary' as const, label: t('modules.diary'), icon: '📝' },
    { id: 'results' as const, label: t('modules.results'), icon: '📊' },
  ];

  return (
    <div className="flex justify-center mb-8">
      <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-2 border border-cyan-500/30">
        <div className="flex space-x-2">
          {modules.map((module) => (
            <button
              key={module.id}
              onClick={() => onModuleChange(module.id)}
              className={`
                px-6 py-3 rounded-xl font-rajdhani font-semibold transition-all duration-300
                flex items-center space-x-2 min-w-[120px] justify-center
                ${activeModule === module.id
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/25'
                  : 'text-cyan-200 hover:text-white hover:bg-white/10'
                }
              `}
            >
              <span className="text-lg">{module.icon}</span>
              <span className="text-sm sm:text-base">{module.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};