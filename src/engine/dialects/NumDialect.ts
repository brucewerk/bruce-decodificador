import type { Dialect } from "../types/Dialect";
import { normalizeLetter } from "../../shared/text/normalize";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export class NumDialect implements Dialect {
  readonly id = "num";

  readonly name = "Código NUM";

  readonly description = "Substitui cada letra pela sua posição no alfabeto.";

  readonly version = "1.0.0";

  encode(text: string): string {
    return [...text]
      .map((char) => {
        const normalized = normalizeLetter(char).toUpperCase();

        const index = LETTERS.indexOf(normalized);

        if (index === -1) {
          return char;
        }

        return String(index + 1).padStart(2, "0");
      })
      .join("");
  }

  decode(text: string): string {
    return text.replace(/\d{2}/g, (value) => {
      const index = Number(value) - 1;

      if (index < 0 || index >= LETTERS.length) {
        return value;
      }

      return LETTERS[index];
    });
  }

  canDecode(text: string): boolean {
    return /^(\d{2}|\s|[^\p{L}\p{N}])*$/u.test(text);
  }
}
