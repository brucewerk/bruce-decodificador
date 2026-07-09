import { X, Download, Upload, ChevronDown } from "lucide-react";
import styles from "./Translator.module.css";
import { useState } from "react";

type Props = {
  query: string;
  onQueryChange(value: string): void;
  onlyFavorites: boolean;
  onToggleFavorites(): void;
  onClearSearch(): void;
  onExport?: () => void;
  onExportCSV?: () => void;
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
  onExportCSV,
  onImport,
  total = 0,
}: Props) {
  const [showExportMenu, setShowExportMenu] = useState(false);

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

      {(onExport || onExportCSV) && (
        <div className={styles.exportMenu}>
          <button
            className={styles.exportButton}
            onClick={() => setShowExportMenu(!showExportMenu)}
          >
            <Download size={14} /> Exportar <ChevronDown size={12} />
          </button>
          {showExportMenu && (
            <div className={styles.exportDropdown}>
              {onExport && (
                <button
                  onClick={() => {
                    onExport();
                    setShowExportMenu(false);
                  }}
                >
                  📄 JSON
                </button>
              )}
              {onExportCSV && (
                <button
                  onClick={() => {
                    onExportCSV();
                    setShowExportMenu(false);
                  }}
                >
                  📊 CSV
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {onImport && (
        <label className={styles.importButton} title="Importar histórico">
          <Upload size={14} /> Importar
          <input
            type="file"
            accept=".json"
            onChange={handleImport}
            style={{ display: "none" }}
          />
        </label>
      )}

      <span className={styles.historyStats}>{total} itens</span>
    </div>
  );
}
