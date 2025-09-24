import React, { useState, useMemo } from 'react';
import type { Language, TranslationResult } from '../types';

interface CodeOutputProps {
  result: TranslationResult;
  targetLang: Language;
  t: (key: any) => string;
}

type Tab = 'translation' | 'explanation' | 'practices';

const CopyButton: React.FC<{ textToCopy: string; t: (key: any) => string; }> = ({ textToCopy, t }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        if (!textToCopy) return;
        navigator.clipboard.writeText(textToCopy).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };
    
    return (
        <div className="relative group flex items-center">
            <span className="absolute bottom-full mb-2 right-1/2 translate-x-1/2 hidden group-hover:block px-2 py-1 bg-gray-600 text-white text-xs rounded-md whitespace-nowrap pointer-events-none z-20">
                {copied ? t('copiedButton') : t('copyButton')}
            </span>
            <button
                onClick={handleCopy}
                className="p-2 rounded-md hover:bg-gray-700 text-gray-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500"
                aria-label={copied ? t('copiedButton') : t('copyButton')}
            >
                {copied ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                )}
            </button>
        </div>
    );
}


const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors duration-200 focus:outline-none ${
      active
        ? 'bg-gray-700 text-cyan-400 border-b-2 border-cyan-400'
        : 'text-gray-400 hover:bg-gray-700/50'
    }`}
  >
    {children}
  </button>
);

// This component is defined outside the main component to avoid re-creation on re-renders.
const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
    // A simple markdown to HTML converter
    const renderContent = () => {
        return content
            .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold text-cyan-400 mt-4 mb-2">$1</h3>')
            .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold text-white mt-6 mb-3">$1</h2>')
            .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-extrabold text-white mt-8 mb-4">$1</h1>')
            .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-white">$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`([^`]+)`/g, '<code class="bg-gray-900 text-yellow-400 rounded-sm px-1.5 py-0.5 font-mono text-sm">$1</code>')
            .replace(/^\* (.*$)/gim, '<li class="ml-6 my-1">$1</li>')
            .replace(/(<li.*>.*<\/li>)/gim, '<ul class="list-disc list-inside">$1</ul>') // Wrap LIs in UL
            .replace(/\n/g, '<br />'); // Convert newlines to breaks
    };

    return <div className="prose-invert text-gray-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: renderContent() }} />;
};


export const CodeOutput: React.FC<CodeOutputProps> = ({ result, targetLang, t }) => {
  const [activeTab, setActiveTab] = useState<Tab>('translation');

  const textToCopy = useMemo(() => {
    switch (activeTab) {
      case 'translation':
        return result.translatedCode;
      case 'explanation':
        return result.explanation;
      case 'practices':
        return result.bestPractices;
      default:
        return '';
    }
  }, [activeTab, result]);

  return (
    <div className="h-full flex flex-col">
      <div className="flex-shrink-0 bg-gray-800 border-b border-gray-700 px-4 flex justify-between items-center">
        <nav className="flex space-x-2">
          <TabButton active={activeTab === 'translation'} onClick={() => setActiveTab('translation')}>{t('tabTranslation')}</TabButton>
          <TabButton active={activeTab === 'explanation'} onClick={() => setActiveTab('explanation')}>{t('tabExplanation')}</TabButton>
          <TabButton active={activeTab === 'practices'} onClick={() => setActiveTab('practices')}>{t('tabBestPractices')}</TabButton>
        </nav>
        <CopyButton textToCopy={textToCopy} t={t} />
      </div>
      <div className="flex-grow overflow-auto bg-gray-900 rounded-b-lg">
        {activeTab === 'translation' && (
          <div className="h-full">
            <pre className="h-full p-4 overflow-auto">
              <code className={`language-${targetLang.id.toLowerCase()} font-mono text-sm`}>
                {result.translatedCode}
              </code>
            </pre>
          </div>
        )}
        {activeTab === 'explanation' && (
          <div className="p-6">
            <MarkdownRenderer content={result.explanation} />
          </div>
        )}
        {activeTab === 'practices' && (
          <div className="p-6">
            <MarkdownRenderer content={result.bestPractices} />
          </div>
        )}
      </div>
    </div>
  );
};