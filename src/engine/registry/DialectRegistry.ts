import type { Dialect } from "../types/Dialect";

export class DialectRegistry {
  private readonly dialects = new Map<string, Dialect>();

  register(dialect: Dialect): void {
    this.dialects.set(dialect.id, dialect);
  }

  get(id: string): Dialect | undefined {
    return this.dialects.get(id);
  }

  list(): Dialect[] {
    return [...this.dialects.values()];
  }

  has(id: string): boolean {
    return this.dialects.has(id);
  }

  clear(): void {
    this.dialects.clear();
  }
}
