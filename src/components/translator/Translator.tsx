import { useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Save, Loader2 } from "lucide-react";

import styles from "./Translator.module.css";
import InputArea from "./InputArea";
import OutputArea from "./OutputArea";
import HistoryToolbar from "./HistoryToolbar";
import HistoryList from "./HistoryList";

import { useTranslator } from "../../hooks/useTranslator";
import { useHistory } from "../../hooks/useHistory";
import { useHistorySearch } from "../../hooks/useHistorySearch";
import { useKeyboardShortcuts } from "../../hooks/useKeyboardShortcuts";

import { notify } from "../../services/notify";

const DIALECTS = [
  { id: "vog" as const, label: "🔐 VOG", desc: "Vogais expandida" },
  { id: "num" as const, label: "🔢 NUM", desc: "Alfabeto numérico" },
  { id: "base64" as const, label: "📦 Base64", desc: "Codificação Base64" },
  { id: "rot13" as const, label: "🔄 ROT13", desc: "Cifra de César 13" },
  { id: "morse" as const, label: "📡 Morse", desc: "Código Morse" },
];

function Translator() {
  const searchInputRef = useRef<HTMLInputElement>(null);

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

  const {
    history,
    loading,
    total,
    totalPages,
    loadPage,
    create,
    update,
    toggleFavorite,
    togglePinned,
    remove,
    clear: clearHistory,
    exportHistory,
    importHistory,
  } = useHistory();

  const {
    query,
    setQuery,
    onlyFavorites,
    toggleFavorites,
    filtered,
    clearSearch,
  } = useHistorySearch(history);

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onSave: handleSave,
    onClear: clear,
    onSwap: swap,
    onSearch: () => {
      searchInputRef.current?.focus();
    },
  });

  async function handleSave() {
    if (!text.trim()) {
      notify.error("Digite um texto para salvar.");
      return;
    }

    if (!output.trim()) {
      notify.error("Nenhum resultado para salvar.");
      return;
    }

    const duplicated = history.find(
      (item) =>
        item.input === text &&
        item.output === output &&
        item.mode === mode &&
        item.dialect === dialect,
    );

    if (duplicated) {
      notify.error("Esta tradução já está salva.");
      return;
    }

    try {
      await create({
        dialect,
        mode,
        input: text,
        output,
      });
      notify.success("Tradução salva!");
    } catch {
      notify.error("Não foi possível salvar a tradução.");
    }
  }

  function handleLoad(item: any) {
    setDialect(item.dialect);
    setMode(item.mode);
    setText(item.input);
  }

  // Ordenação: pinned primeiro, depois favorites, depois normal
  const pinned = useMemo(
    () => filtered.filter((item) => item.pinned),
    [filtered],
  );

  const favorites = useMemo(
    () => filtered.filter((item) => item.favorite && !item.pinned),
    [filtered],
  );

  const normal = useMemo(
    () => filtered.filter((item) => !item.favorite && !item.pinned),
    [filtered],
  );

  return (
    <div className={styles.container}>
      <div className={styles.shortcuts}>
        <kbd>Ctrl+Enter</kbd> Salvar · <kbd>Ctrl+K</kbd> Limpar ·{" "}
        <kbd>Ctrl+I</kbd> Inverter · <kbd>Ctrl+F</kbd> Buscar
      </div>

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
        {DIALECTS.map((d) => (
          <button
            key={d.id}
            className={`${styles.card} ${dialect === d.id ? styles.active : ""}`}
            onClick={() => setDialect(d.id)}
          >
            {d.label}
            <span>{d.desc}</span>
          </button>
        ))}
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

      {loading && (
        <div className={styles.loadingBar}>
          <Loader2 className={styles.spinner} size={20} />
          <span>Carregando histórico...</span>
        </div>
      )}

      <HistoryToolbar
        query={query}
        onQueryChange={setQuery}
        onlyFavorites={onlyFavorites}
        onToggleFavorites={toggleFavorites}
        onClearSearch={clearSearch}
        onExport={exportHistory}
        onImport={importHistory}
        total={total}
      />

      <HistoryList
        favorites={[...pinned, ...favorites]}
        history={normal}
        onLoad={handleLoad}
        onFavorite={toggleFavorite}
        onPin={togglePinned}
        onDelete={remove}
        onClear={clearHistory}
        onUpdate={update}
        loading={loading}
        totalPages={totalPages}
        currentPage={1}
        onPageChange={loadPage}
      />
    </div>
  );
}

export default Translator;
