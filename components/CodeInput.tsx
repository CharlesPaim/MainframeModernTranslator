
import React from 'react';
import type { Language } from '../types';
import { SOURCE_LANGUAGES, TARGET_LANGUAGES } from '../constants';
import { TranslateIcon } from './icons/TranslateIcon';

interface CodeInputProps {
  sourceLang: Language;
  setSourceLang: (lang: Language) => void;
  targetLang: Language;
  setTargetLang: (lang: Language) => void;
  sourceCode: string;
  setSourceCode: (code: string) => void;
  onTranslate: () => void;
  isLoading: boolean;
  t: (key: any, replacements?: { [key: string]: string }) => string;
}

const LanguageSelector: React.FC<{
  label: string;
  selectedLang: Language;
  setSelectedLang: (lang: Language) => void;
  languages: Language[];
}> = ({ label, selectedLang, setSelectedLang, languages }) => (
  <div className="flex-1">
    <label htmlFor={label} className="block text-sm font-medium text-gray-400 mb-1">{label}</label>
    <select
      id={label}
      value={selectedLang.id}
      onChange={(e) => {
        const selected = languages.find(l => l.id === e.target.value);
        if (selected) setSelectedLang(selected);
      }}
      className="w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm pl-3 pr-10 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 sm:text-sm"
    >
      {languages.map((lang) => (
        <option key={lang.id} value={lang.id}>{lang.name}</option>
      ))}
    </select>
  </div>
);


export const CodeInput: React.FC<CodeInputProps> = ({
  sourceLang,
  setSourceLang,
  targetLang,
  setTargetLang,
  sourceCode,
  setSourceCode,
  onTranslate,
  isLoading,
  t,
}) => {
  return (
    <div className="flex flex-col space-y-4 bg-gray-800 p-6 rounded-lg shadow-2xl border border-gray-700">
      <div className="flex flex-col sm:flex-row gap-4">
         <LanguageSelector 
            label={t('from')}
            selectedLang={sourceLang}
            setSelectedLang={setSourceLang}
            languages={SOURCE_LANGUAGES}
        />
        <LanguageSelector 
            label={t('to')}
            selectedLang={targetLang}
            setSelectedLang={setTargetLang}
            languages={TARGET_LANGUAGES}
        />
      </div>
      <div>
        <label htmlFor="source-code" className="block text-sm font-medium text-gray-400 mb-1">
          {t('legacyCode')}
        </label>
        <textarea
          id="source-code"
          rows={15}
          className="w-full font-mono bg-gray-900 border border-gray-600 rounded-md p-3 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 placeholder-gray-500"
          placeholder={t('placeholder', { lang: sourceLang.name })}
          value={sourceCode}
          onChange={(e) => setSourceCode(e.target.value)}
          disabled={isLoading}
        />
      </div>
      <button
        onClick={onTranslate}
        disabled={isLoading || !sourceCode.trim()}
        className="w-full flex items-center justify-center bg-cyan-600 hover:bg-cyan-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg transform hover:scale-105 active:scale-100 disabled:scale-100"
      >
        <TranslateIcon className="h-5 w-5 mr-2" />
        {isLoading ? t('translatingButton') : t('translateButton')}
      </button>
    </div>
  );
};
