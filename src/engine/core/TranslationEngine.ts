import { DialectRegistry } from "../registry/DialectRegistry";
import type { TranslationOptions } from "./TranslationOptions";
import type { TranslationResult } from "./TranslationResult";

export class TranslationEngine {
  constructor(private readonly registry: DialectRegistry) {}

  encode(options: TranslationOptions): TranslationResult {
    const dialect = this.registry.get(options.dialectId);

    if (!dialect) {
      throw new Error(`Dialect '${options.dialectId}' not found.`);
    }

    const start = performance.now();

    const output = dialect.encode(options.text);

    const end = performance.now();

    return {
      success: true,
      dialectId: dialect.id,
      input: options.text,
      output,
      executionTimeMs: end - start,
      warnings: [],
    };
  }

  decode(options: TranslationOptions): TranslationResult {
    const dialect = this.registry.get(options.dialectId);

    if (!dialect) {
      throw new Error(`Dialect '${options.dialectId}' not found.`);
    }

    const start = performance.now();

    const output = dialect.decode(options.text);

    const end = performance.now();

    return {
      success: true,
      dialectId: dialect.id,
      input: options.text,
      output,
      executionTimeMs: end - start,
      warnings: [],
    };
  }
}
