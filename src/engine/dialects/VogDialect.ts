import type { Dialect } from "../types/Dialect";
import { normalizeLetter } from "../../shared/text/normalize";

const MAP: Record<string, string> = {
  A: "amber",
  E: "enter",
  I: "inis",
  O: "omber",
  U: "ufter",
};

export class VogDialect implements Dialect {
  readonly id = "vog";

  readonly name = "Código VOG";

  readonly description = "Substitui cada vogal por uma palavra correspondente.";

  readonly version = "1.0.0";

  encode(text: string): string {
    return [...text]
      .map((char) => {
        const normalized = normalizeLetter(char);

        const upper = normalized.toUpperCase();

        if (!(upper in MAP)) {
          return char;
        }

        const replacement = MAP[upper];

        return char === char.toUpperCase()
          ? replacement.toUpperCase()
          : replacement.toLowerCase();
      })
      .join("");
  }

  decode(text: string): string {
    return text
      .replace(/AMBER/g, "A")
      .replace(/amber/g, "a")

      .replace(/ENTER/g, "E")
      .replace(/enter/g, "e")

      .replace(/INIS/g, "I")
      .replace(/inis/g, "i")

      .replace(/OMBER/g, "O")
      .replace(/omber/g, "o")

      .replace(/UFTER/g, "U")
      .replace(/ufter/g, "u");
  }

  canDecode(text: string): boolean {
    return /(AMBER|amber|ENTER|enter|INIS|inis|OMBER|omber|UFTER|ufter)/.test(
      text,
    );
  }
}
