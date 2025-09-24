
export interface Language {
  id: string;
  name: string;
}

export interface TranslationResult {
  translatedCode: string;
  explanation: string;
  bestPractices: string;
}
