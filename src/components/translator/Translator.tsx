import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Trash2, Clipboard, RefreshCw } from "lucide-react";

import styles from "./Translator.module.css";

import InputArea from "./InputArea";
import OutputArea from "./OutputArea";

import { NumDialect, VogDialect } from "../../engine";

type DialectType = "vog" | "num";

function Translator() {
  const [dialect, setDialect] = useState<DialectType>("vog");
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  const vog = useMemo(() => new VogDialect(), []);
  const num = useMemo(() => new NumDialect(), []);

  const engine = useMemo(
    () => (dialect === "vog" ? vog : num),
    [dialect, vog, num],
  );

  const output = useMemo(() => engine.encode(text), [engine, text]);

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

  function handleInvert() {
    setText(engine.decode(text));
  }

  return (
    <div className={styles.container}>
      {/* Dialects */}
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

      {/* Editor */}
      <div className={styles.grid}>
        {/* INPUT */}
        <div className={styles.panel}>
          <h3>Texto Original</h3>

          <InputArea value={text} onChange={setText} />

          <div className={styles.actions}>
            <button onClick={handlePaste}>
              <Clipboard size={14} /> Colar
            </button>

            <button onClick={handleClear}>
              <Trash2 size={14} /> Limpar
            </button>

            <button onClick={handleInvert}>
              <RefreshCw size={14} /> Inverter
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
    </div>
  );
}

export default Translator;
