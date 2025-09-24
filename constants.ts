
import type { Language } from './types';

export const SOURCE_LANGUAGES: Language[] = [
  { id: 'COBOL', name: 'COBOL' },
  { id: 'Natural', name: 'Natural' },
  { id: 'JCL', name: 'JCL' },
];

export const TARGET_LANGUAGES: Language[] = [
  { id: 'Java', name: 'Java' },
  { id: 'Python', name: 'Python' },
  { id: 'C#', name: 'C#' },
  { id: 'PHP', name: 'PHP' },
  { id: 'JavaScript', name: 'JavaScript' },
];

const translations = {
  'pt-br': {
    appName: 'Mainframe <span class="text-cyan-400">para</span> Moderno',
    appSlogan: 'Seu Assistente de Migração com IA',
    from: 'De',
    to: 'Para',
    legacyCode: 'Código Legado',
    placeholder: 'Digite seu código {lang} aqui...',
    translateButton: 'Traduzir & Explicar',
    translatingButton: 'Traduzindo...',
    outputTitle: 'Seu código traduzido aparecerá aqui',
    outputSubtitle: 'Insira seu código legado, escolha a linguagem de destino e clique em "Traduzir" para iniciar sua jornada de migração.',
    loadingMessage: 'Modernizando seu código...',
    errorTitle: 'Falha na Tradução',
    errorMessage: 'Ocorreu um erro durante a tradução. Por favor, verifique sua chave de API e tente novamente.',
    emptyCodeError: 'Por favor, insira algum código para traduzir.',
    tabTranslation: 'Tradução',
    tabExplanation: 'Explicação',
    tabBestPractices: 'Melhores Práticas',
    copyButton: 'Copiar Código',
    copiedButton: 'Copiado!',
    language: 'Idioma',
    pt: 'Português (BR)',
    en: 'English (US)',
  },
  'en': {
    appName: 'Mainframe <span class="text-cyan-400">to</span> Modern',
    appSlogan: 'Your AI-Powered Migration Assistant',
    from: 'From',
    to: 'To',
    legacyCode: 'Legacy Code',
    placeholder: 'Enter your {lang} code here...',
    translateButton: 'Translate & Explain',
    translatingButton: 'Translating...',
    outputTitle: 'Your translated code will appear here',
    outputSubtitle: 'Enter your legacy code, choose your target language, and click "Translate" to begin your migration journey.',
    loadingMessage: 'Modernizing your code...',
    errorTitle: 'Translation Failed',
    errorMessage: 'An error occurred while translating. Please check your API key and try again.',
    emptyCodeError: 'Please enter some code to translate.',
    tabTranslation: 'Translation',
    tabExplanation: 'Explanation',
    tabBestPractices: 'Best Practices',
    copyButton: 'Copy Code',
    copiedButton: 'Copied!',
    language: 'Language',
    pt: 'Português (BR)',
    en: 'English (US)',
  }
};

type TranslationKey = keyof typeof translations['en'];

export const getTranslator = (locale: 'en' | 'pt-br') => {
    return (key: TranslationKey, replacements?: { [key: string]: string }): string => {
        let message = translations[locale][key] || translations['en'][key];
        if (replacements) {
            Object.keys(replacements).forEach(placeholder => {
                message = message.replace(`{${placeholder}}`, replacements[placeholder]);
            });
        }
        return message;
    }
};
