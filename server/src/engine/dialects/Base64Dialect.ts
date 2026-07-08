import type { Dialect } from "../types/Dialect";

export class Base64Dialect implements Dialect {
  readonly id = "base64";
  readonly name = "Base64";
  readonly description = "Codificação Base64 padrão";
  readonly version = "1.0.0";

  encode(text: string): string {
    try {
      // Usa Buffer para Node.js, btoa para browser
      if (typeof btoa !== "undefined") {
        return btoa(unescape(encodeURIComponent(text)));
      }
      return Buffer.from(text, "utf-8").toString("base64");
    } catch {
      return "";
    }
  }

  decode(text: string): string {
    try {
      if (typeof atob !== "undefined") {
        return decodeURIComponent(escape(atob(text)));
      }
      return Buffer.from(text, "base64").toString("utf-8");
    } catch {
      return "";
    }
  }

  canDecode(text: string): boolean {
    try {
      const decoded =
        typeof atob !== "undefined"
          ? atob(text)
          : Buffer.from(text, "base64").toString("utf-8");
      return /^[\x00-\x7F]*$/.test(decoded);
    } catch {
      return false;
    }
  }
}
