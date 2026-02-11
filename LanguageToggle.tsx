'use client';

import { useLanguage } from '@/context/LanguageContext';

export function LanguageToggle() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="flex gap-2">
      <button
        onClick={() => setLocale('ko')}
        className={`px-3 py-1 rounded ${
          locale === 'ko'
            ? 'bg-blue-500 text-white'
            : 'bg-gray-200 text-gray-800'
        }`}
      >
        한국어
      </button>
      <button
        onClick={() => setLocale('en')}
        className={`px-3 py-1 rounded ${
          locale === 'en'
            ? 'bg-blue-500 text-white'
            : 'bg-gray-200 text-gray-800'
        }`}
      >
        English
      </button>
    </div>
  );
}
