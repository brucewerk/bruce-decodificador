import type { Dialect } from "../types/Dialect";

export class Rot13Dialect implements Dialect {
  readonly id = "rot13";
  readonly name = "ROT13";
  readonly description = "Cifra de César com deslocamento 13";
  readonly version = "1.0.0";

  encode(text: string): string {
    return this.rot13(text);
  }

  decode(text: string): string {
    return this.rot13(text);
  }

  private rot13(text: string): string {
    return text.replace(/[A-Za-z]/g, (char) => {
      const code = char.charCodeAt(0);
      const base = code >= 65 && code <= 90 ? 65 : 97;
      return String.fromCharCode(((code - base + 13) % 26) + base);
    });
  }

  canDecode(text: string): boolean {
    return /[A-Za-z]/.test(text);
  }
}
