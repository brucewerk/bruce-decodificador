export interface TranslationResult {
  success: boolean;

  dialectId: string;

  input: string;

  output: string;

  executionTimeMs: number;

  warnings: string[];
}
