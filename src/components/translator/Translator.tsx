import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Copy,
  Trash2,
  Clipboard,
  RefreshCw,
  ArrowLeftRight,
} from "lucide-react";

import styles from "./Translator.module.css";

import InputArea from "./InputArea";
import OutputArea from "./OutputArea";

import { NumDialect, VogDialect } from "../../engine";

type DialectType = "vog" | "num";
type ModeType = "encode" | "decode";

function Translator() {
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
    if (mode === "encode") {
      return engine.encode(text);
    }
    return engine.decode(text);
  }, [mode, engine, text]);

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

  return (
    <div className={styles.container}>
      {/* MODE SWITCH */}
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

      {/* EDITOR */}
      <div className={styles.grid}>
        <div className={styles.panel}>
          <h3>{mode === "encode" ? "Texto Original" : "Texto Codificado"}</h3>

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

        <div className={styles.panel}>
          <h3>
            {mode === "encode"
              ? "Resultado Codificado"
              : "Resultado Decodificado"}
          </h3>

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
    </div>
  );
}

export default Translator;
