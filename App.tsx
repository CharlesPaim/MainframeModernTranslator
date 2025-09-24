
import React, { useState, useCallback, useMemo } from 'react';
import { Header } from './components/Header';
import { CodeInput } from './components/CodeInput';
import { CodeOutput } from './components/CodeOutput';
import { Spinner } from './components/Spinner';
import { translateAndExplainCode } from './services/geminiService';
import type { Language, TranslationResult } from './types';
import { SOURCE_LANGUAGES, TARGET_LANGUAGES, getTranslator } from './constants';

const App: React.FC = () => {
  const [sourceLang, setSourceLang] = useState<Language>(SOURCE_LANGUAGES[0]);
  const [targetLang, setTargetLang] = useState<Language>(TARGET_LANGUAGES[0]);
  const [sourceCode, setSourceCode] = useState<string>('');
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [locale, setLocale] = useState<'pt-br' | 'en'>('pt-br');

  const t = useMemo(() => getTranslator(locale), [locale]);

  const handleTranslate = useCallback(async () => {
    if (!sourceCode.trim()) {
      setError(t('emptyCodeError'));
      return;
    }
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const translationResult = await translateAndExplainCode(sourceCode, sourceLang.id, targetLang.id, locale);
      setResult(translationResult);
    } catch (err) {
      console.error(err);
      setError(t('errorMessage'));
    } finally {
      setIsLoading(false);
    }
  }, [sourceCode, sourceLang, targetLang, locale, t]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col">
      <Header locale={locale} setLocale={setLocale} t={t} />
      <main className="flex-grow p-4 md:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <CodeInput
          sourceLang={sourceLang}
          setSourceLang={setSourceLang}
          targetLang={targetLang}
          setTargetLang={setTargetLang}
          sourceCode={sourceCode}
          setSourceCode={setSourceCode}
          onTranslate={handleTranslate}
          isLoading={isLoading}
          t={t}
        />
        <div className="relative w-full h-full min-h-[60vh] lg:min-h-[80vh] bg-gray-800 rounded-lg shadow-2xl border border-gray-700">
          {isLoading ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
              <Spinner />
              <p className="text-lg text-cyan-400 animate-pulse">{t('loadingMessage')}</p>
            </div>
          ) : error ? (
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div className="bg-red-900/50 border border-red-700 text-red-300 p-6 rounded-lg text-center">
                <h3 className="font-bold text-lg mb-2">{t('errorTitle')}</h3>
                <p>{error}</p>
              </div>
            </div>
          ) : result ? (
            <CodeOutput result={result} targetLang={targetLang} t={t} />
          ) : (
             <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2 1M4 7l2-1M4 7v2.5M12 21.5v-2.5M12 18.5l-2-1m2 1l2-1" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18.5v-2.5m0 0l-2 1m2-1l2 1m-2-1v-2.5m0 0l2-1m-2 1l-2-1" />
                </svg>
                <h2 className="text-xl font-semibold text-gray-400">{t('outputTitle')}</h2>
                <p className="text-gray-500 mt-2">{t('outputSubtitle')}</p>
              </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
