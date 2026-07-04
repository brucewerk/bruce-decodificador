import { useMemo, useState } from "react";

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

  const engine = useMemo(() => {
    return dialect === "vog" ? vog : num;
  }, [dialect, vog, num]);

  const output = useMemo(() => {
    return engine.encode(text);
  }, [engine, text]);

  function handleCopy() {
    navigator.clipboard.writeText(output);
    setCopied(true);

    setTimeout(() => setCopied(false), 2000);
  }

  function handleClear() {
    setText("");
  }

  function handlePaste() {
    navigator.clipboard.readText().then((clip) => {
      setText(clip);
    });
  }

  function handleInvert() {
    const decoded = engine.decode(text);
    setText(decoded);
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
        <div className={styles.panel}>
          <h3>Texto Original</h3>

          <InputArea value={text} onChange={setText} />

          <div className={styles.actions}>
            <button onClick={handlePaste}>📥 Colar</button>
            <button onClick={handleClear}>🧹 Limpar</button>
            <button onClick={handleInvert}>🔁 Inverter</button>
          </div>
        </div>

        <div className={styles.panel}>
          <h3>Resultado</h3>

          <OutputArea value={output} />

          <div className={styles.actions}>
            <button onClick={handleCopy}>
              {copied ? "✔ Copiado!" : "📋 Copiar"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Translator;
