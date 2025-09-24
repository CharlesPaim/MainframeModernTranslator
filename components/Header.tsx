
import React from 'react';
import { CodeIcon } from './icons/CodeIcon';

interface HeaderProps {
    locale: 'pt-br' | 'en';
    setLocale: (locale: 'pt-br' | 'en') => void;
    t: (key: any) => string;
}


export const Header: React.FC<HeaderProps> = ({ locale, setLocale, t }) => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm sticky top-0 z-10 border-b border-gray-700 shadow-lg">
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <CodeIcon className="h-8 w-8 text-cyan-400" />
          <h1 className="text-2xl font-bold text-white tracking-tight" dangerouslySetInnerHTML={{ __html: t('appName') }}>
          </h1>
        </div>
        <div className="flex items-center space-x-4">
            <p className="hidden md:block text-sm text-gray-400">{t('appSlogan')}</p>
            <div className="relative">
                 <select
                    value={locale}
                    onChange={(e) => setLocale(e.target.value as 'pt-br' | 'en')}
                    className="w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm pl-3 pr-8 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 sm:text-sm appearance-none"
                    aria-label={t('language')}
                >
                    <option value="pt-br">{t('pt')}</option>
                    <option value="en">{t('en')}</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
            </div>
        </div>
      </div>
    </header>
  );
};
