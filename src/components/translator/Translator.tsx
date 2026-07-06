import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Save, History, Star, StarOff } from "lucide-react";

import styles from "./Translator.module.css";

import InputArea from "./InputArea";
import OutputArea from "./OutputArea";

import { useTranslator } from "../../hooks/useTranslator";
import { useHistory } from "../../hooks/useHistory";
import type { TranslationHistory } from "../../types/history";

function Translator() {
  const {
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
  } = useTranslator();

  const { history, create, toggleFavorite, clear: clearHistory } = useHistory();

  async function handleSave() {
    if (!text.trim()) return;
    if (!output.trim()) return;

    const duplicated = history.find(
      (item) =>
        item.input === text &&
        item.output === output &&
        item.mode === mode &&
        item.dialect === dialect,
    );

    if (duplicated) return;

    await create({
      dialect,
      mode,
      input: text,
      output,
    });
  }

  function handleLoad(item: TranslationHistory) {
    setDialect(item.dialect);
    setMode(item.mode);
    setText(item.input);
  }

  const favorites = useMemo(() => history.filter((h) => h.favorite), [history]);

  const normal = useMemo(() => history.filter((h) => !h.favorite), [history]);

  return (
    <div className={styles.container}>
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

      <div className={styles.grid}>
        <div className={styles.panel}>
          <h3>Entrada</h3>

          <InputArea value={text} onChange={setText} />

          <div className={styles.actions}>
            <button onClick={paste}>📥 Colar</button>
            <button onClick={clear}>🧹 Limpar</button>
            <button onClick={swap}>🔁 Inverter</button>
          </div>
        </div>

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
            <button onClick={copy}>
              <Copy size={14} />
              {copied ? " Copiado!" : " Copiar"}
            </button>

            <button onClick={handleSave}>
              <Save size={14} /> Salvar
            </button>
          </div>
        </div>
      </div>
      {favorites.length > 0 && (
        <div className={styles.history}>
          <div className={styles.historyHeader}>
            <h3>⭐ Favoritos</h3>

            <button onClick={clearHistory}>🧹 Limpar tudo</button>
          </div>

          <div className={styles.historyList}>
            {favorites.map((item) => (
              <div
                key={item.id}
                className={styles.historyItem}
                onClick={() => handleLoad(item)}
              >
                <strong>
                  ⭐ {item.mode.toUpperCase()} - {item.dialect.toUpperCase()}
                </strong>

                <span>{item.input}</span>

                <small>{item.output}</small>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(item.id);
                  }}
                >
                  <StarOff size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className={styles.history}>
        <div className={styles.historyHeader}>
          <h3>
            <History size={14} /> Histórico
          </h3>
        </div>

        <div className={styles.historyList}>
          {normal.map((item) => (
            <div
              key={item.id}
              className={styles.historyItem}
              onClick={() => handleLoad(item)}
            >
              <strong>
                {item.mode.toUpperCase()} - {item.dialect.toUpperCase()}
              </strong>

              <span>{item.input}</span>

              <small>{item.output}</small>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(item.id);
                }}
              >
                <Star size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Translator;
