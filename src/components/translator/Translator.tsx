import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Trash2, Clipboard, ArrowLeftRight, History } from "lucide-react";

import styles from "./Translator.module.css";

import InputArea from "./InputArea";
import OutputArea from "./OutputArea";

import { NumDialect, VogDialect } from "../../engine";

type DialectType = "vog" | "num";
type ModeType = "encode" | "decode";

type HistoryItem = {
  id: string;
  dialect: DialectType;
  mode: ModeType;
  input: string;
  output: string;
  timestamp: number;
};

function Translator() {
  const [dialect, setDialect] = useState<DialectType>("vog");
  const [mode, setMode] = useState<ModeType>("encode");

  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  const [history, setHistory] = useState<HistoryItem[]>([]);

  const vog = useMemo(() => new VogDialect(), []);
  const num = useMemo(() => new NumDialect(), []);

  const engine = useMemo(
    () => (dialect === "vog" ? vog : num),
    [dialect, vog, num],
  );

  const output = useMemo(() => {
    if (!text) return "";

    return mode === "encode" ? engine.encode(text) : engine.decode(text);
  }, [mode, engine, text]);

  /* LOAD HISTORY */
  useEffect(() => {
    const saved = localStorage.getItem("bruce-history");
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  /* SAVE HISTORY */
  useEffect(() => {
    localStorage.setItem("bruce-history", JSON.stringify(history));
  }, [history]);

  /* ADD HISTORY ENTRY */
  useEffect(() => {
    if (!text || !output) return;

    const entry: HistoryItem = {
      id: crypto.randomUUID(),
      dialect,
      mode,
      input: text,
      output,
      timestamp: Date.now(),
    };

    setHistory((prev) => [entry, ...prev].slice(0, 20));
  }, [output]);

  function handleCopy() {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  function handleClear() {
    setText("");
  }

  function handlePaste() {
    navigator.clipboard.readText().then(setText);
  }

  function handleSwap() {
    setText(output);
    setMode(mode === "encode" ? "decode" : "encode");
  }

  function handleLoadHistory(item: HistoryItem) {
    setDialect(item.dialect);
    setMode(item.mode);
    setText(item.input);
  }

  function handleClearHistory() {
    setHistory([]);
    localStorage.removeItem("bruce-history");
  }

  return (
    <div className={styles.container}>
      {/* MODE */}
      <div className={styles.modeSwitch}>
        <button
          className={mode === "encode" ? styles.activeMode : ""}
          onClick={() => setMode("encode")}
        >
          🔐 Encode
        </button>

        <button
          className={mode === "decode" ? styles.activeMode : ""}
          onClick={() => setMode("decode")}
        >
          🔓 Decode
        </button>
      </div>

      {/* DIALECTS */}
      <div className={styles.dialects}>
        <button
          className={`${styles.card} ${dialect === "vog" ? styles.active : ""}`}
          onClick={() => setDialect("vog")}
        >
          🔐 VOG
          <span>Vogais expandida</span>
        </button>

        <button
          className={`${styles.card} ${dialect === "num" ? styles.active : ""}`}
          onClick={() => setDialect("num")}
        >
          🔢 NUM
          <span>Alfabeto numérico</span>
        </button>
      </div>

      {/* GRID */}
      <div className={styles.grid}>
        {/* INPUT */}
        <div className={styles.panel}>
          <h3>Entrada</h3>

          <InputArea value={text} onChange={setText} />

          <div className={styles.actions}>
            <button onClick={handlePaste}>
              <Clipboard size={14} /> Colar
            </button>

            <button onClick={handleClear}>
              <Trash2 size={14} /> Limpar
            </button>

            <button onClick={handleSwap}>
              <ArrowLeftRight size={14} /> Inverter
            </button>
          </div>
        </div>

        {/* OUTPUT */}
        <div className={styles.panel}>
          <h3>Resultado</h3>

          <AnimatePresence mode="wait">
            <motion.div
              key={output}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <OutputArea value={output} />
            </motion.div>
          </AnimatePresence>

          <div className={styles.actions}>
            <button onClick={handleCopy}>
              <Copy size={14} />
              {copied ? " Copiado!" : " Copiar"}
            </button>
          </div>
        </div>
      </div>

      {/* HISTORY */}
      <div className={styles.history}>
        <div className={styles.historyHeader}>
          <h3>
            <History size={14} /> Histórico
          </h3>

          <button onClick={handleClearHistory}>🧹 Limpar histórico</button>
        </div>

        <div className={styles.historyList}>
          {history.map((item) => (
            <div
              key={item.id}
              className={styles.historyItem}
              onClick={() => handleLoadHistory(item)}
            >
              <strong>
                {item.mode.toUpperCase()} - {item.dialect.toUpperCase()}
              </strong>

              <span>{item.input}</span>
              <small>{item.output}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Translator;
