import { describe, it, expect } from "vitest";
import { VogDialect } from "../engine/dialects/VogDialect";
import { NumDialect } from "../engine/dialects/NumDialect";
import { Base64Dialect } from "../engine/dialects/Base64Dialect";
import { Rot13Dialect } from "../engine/dialects/Rot13Dialect";
import { MorseDialect } from "../engine/dialects/MorseDialect";

describe("Dialetos", () => {
  describe("VogDialect", () => {
    const vog = new VogDialect();

    it("deve codificar vogais", () => {
      expect(vog.encode("A E I O U")).toBe("AMBER ENTER INIS OMBER UFTER");
    });

    it("deve decodificar vogais", () => {
      expect(vog.decode("AMBER ENTER INIS OMBER UFTER")).toBe("A E I O U");
    });
  });

  describe("NumDialect", () => {
    const num = new NumDialect();

    it("deve codificar letras em números", () => {
      expect(num.encode("A B C")).toBe("010203");
    });

    it("deve decodificar números em letras", () => {
      expect(num.decode("010203")).toBe("ABC");
    });
  });

  describe("Base64Dialect", () => {
    const base64 = new Base64Dialect();

    it("deve codificar texto em Base64", () => {
      expect(base64.encode("Hello")).toBe("SGVsbG8=");
    });

    it("deve decodificar Base64 em texto", () => {
      expect(base64.decode("SGVsbG8=")).toBe("Hello");
    });
  });

  describe("ROT13Dialect", () => {
    const rot13 = new Rot13Dialect();

    it("deve codificar ROT13", () => {
      expect(rot13.encode("Hello")).toBe("Uryyb");
    });

    it("deve decodificar ROT13", () => {
      expect(rot13.decode("Uryyb")).toBe("Hello");
    });
  });

  describe("MorseDialect", () => {
    const morse = new MorseDialect();

    it("deve codificar para Morse", () => {
      expect(morse.encode("SOS")).toBe("... --- ...");
    });

    it("deve decodificar de Morse", () => {
      expect(morse.decode("... --- ...")).toBe("SOS");
    });
  });
});
