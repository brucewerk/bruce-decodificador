import { useMemo, useState } from "react";

import styles from "./Translator.module.css";

import InputArea from "./InputArea";
import OutputArea from "./OutputArea";

import { NumDialect, VogDialect } from "../../engine";

type DialectType = "vog" | "num";

function Translator() {
  const [dialect, setDialect] = useState<DialectType>("vog");
  const [text, setText] = useState("");

  const vog = useMemo(() => new VogDialect(), []);
  const num = useMemo(() => new NumDialect(), []);

  const output = useMemo(() => {
    switch (dialect) {
      case "vog":
        return vog.encode(text);
      case "num":
        return num.encode(text);
      default:
        return "";
    }
  }, [dialect, text, vog, num]);

  return (
    <div className={styles.container}>
      {/* Dialect Cards */}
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
        </div>

        <div className={styles.panel}>
          <h3>Resultado</h3>
          <OutputArea value={output} />
        </div>
      </div>
    </div>
  );
}

export default Translator;
