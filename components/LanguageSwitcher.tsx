import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Locale } from '../translations';

export const LanguageSwitcher: React.FC = () => {
  const { locale, setLocale } = useLanguage();

  const languages: { code: Locale; name: string }[] = [
    { code: 'da', name: 'Dansk' },
    { code: 'en', name: 'English' },
  ];

  return (
    <div className="flex items-center space-x-2">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => setLocale(lang.code)}
          className={`
            px-3 py-1 text-sm font-semibold rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-400
            ${locale === lang.code
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }
          `}
        >
          {lang.name}
        </button>
      ))}
    </div>
  );
};
