import { useMemo, useState } from "react";
import {
  NumDialect,
  VogDialect,
  Base64Dialect,
  Rot13Dialect,
  MorseDialect,
} from "../engine";
import { notify } from "../services/notify";

export type DialectType = "vog" | "num" | "base64" | "rot13" | "morse";
export type ModeType = "encode" | "decode";

const dialectMap = {
  vog: new VogDialect(),
  num: new NumDialect(),
  base64: new Base64Dialect(),
  rot13: new Rot13Dialect(),
  morse: new MorseDialect(),
};

export function useTranslator() {
  const [dialect, setDialect] = useState<DialectType>("vog");
  const [mode, setMode] = useState<ModeType>("encode");
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  const engine = useMemo(() => dialectMap[dialect], [dialect]);

  const output = useMemo(() => {
    if (!text) return "";
    try {
      return mode === "encode" ? engine.encode(text) : engine.decode(text);
    } catch {
      return "Erro ao processar texto";
    }
  }, [engine, mode, text]);

  async function copy() {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      notify.success("Texto copiado.");
      setTimeout(() => setCopied(false), 1500);
    } catch {
      notify.error("Não foi possível copiar o texto.");
    }
  }

  async function paste() {
    try {
      const value = await navigator.clipboard.readText();
      setText(value);
    } catch {
      notify.error("Não foi possível acessar a área de transferência.");
    }
  }

  function clear() {
    setText("");
  }

  function swap() {
    if (!output) return;
    setText(output);
    setMode((m) => (m === "encode" ? "decode" : "encode"));
  }

  return {
    dialect,
    setDialect,
    mode,
    setMode,
    text,
    setText,
    output,
    copied,
    copy,
    paste,
    clear,
    swap,
  };
}
