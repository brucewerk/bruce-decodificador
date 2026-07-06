import { useMemo, useState } from "react";
import { NumDialect, VogDialect } from "../engine";

export type DialectType = "vog" | "num";
export type ModeType = "encode" | "decode";

export function useTranslator() {
  const [dialect, setDialect] = useState<DialectType>("vog");
  const [mode, setMode] = useState<ModeType>("encode");
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  const vog = useMemo(() => new VogDialect(), []);
  const num = useMemo(() => new NumDialect(), []);

  const engine = useMemo(
    () => (dialect === "vog" ? vog : num),
    [dialect, vog, num],
  );

  const output = useMemo(() => {
    if (!text) {
      return "";
    }

    return mode === "encode" ? engine.encode(text) : engine.decode(text);
  }, [engine, mode, text]);

  async function copy() {
    if (!output) {
      return;
    }

    await navigator.clipboard.writeText(output);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 1500);
  }

  async function paste() {
    const clipboard = await navigator.clipboard.readText();
    setText(clipboard);
  }

  function clear() {
    setText("");
  }

  function swap() {
    if (!output) {
      return;
    }

    setText(output);
    setMode((current) => (current === "encode" ? "decode" : "encode"));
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
