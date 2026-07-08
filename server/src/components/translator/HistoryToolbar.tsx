import { X, Download, Upload } from "lucide-react";
import styles from "./Translator.module.css";

type Props = {
  query: string;
  onQueryChange(value: string): void;
  onlyFavorites: boolean;
  onToggleFavorites(): void;
  onClearSearch(): void;
  onExport?: () => void;
  onImport?: (file: File) => void;
  total?: number;
};

export default function HistoryToolbar({
  query,
  onQueryChange,
  onlyFavorites,
  onToggleFavorites,
  onClearSearch,
  onExport,
  onImport,
  total = 0,
}: Props) {
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onImport) {
      onImport(file);
    }
    e.target.value = "";
  };

  return (
    <div className={styles.historyToolbar}>
      <div className={styles.searchWrapper}>
        <input
          type="text"
          placeholder="🔍 Pesquisar..."
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />
        {query && (
          <button
            className={styles.clearSearch}
            onClick={onClearSearch}
            title="Limpar busca"
          >
            <X size={14} />
          </button>
        )}
      </div>
      <button
        className={onlyFavorites ? styles.activeFilter : ""}
        onClick={onToggleFavorites}
      >
        {onlyFavorites ? "⭐ Favoritos" : "⭐ Todos"}
      </button>

      {onExport && (
        <button onClick={onExport} title="Exportar histórico">
          <Download size={14} /> Exportar
        </button>
      )}

      {onImport && (
        <>
          <label className={styles.importButton} title="Importar histórico">
            <Upload size={14} /> Importar
            <input
              type="file"
              accept=".json"
              onChange={handleImport}
              style={{ display: "none" }}
            />
          </label>
        </>
      )}

      <span className={styles.historyStats}>{total} itens</span>
    </div>
  );
}
