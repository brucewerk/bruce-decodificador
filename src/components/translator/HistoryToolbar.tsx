import { X } from "lucide-react";
import styles from "./Translator.module.css";

type Props = {
  query: string;
  onQueryChange(value: string): void;
  onlyFavorites: boolean;
  onToggleFavorites(): void;
  onClearSearch(): void; // Renomeado para deixar claro que é busca
  total?: number;
};

export default function HistoryToolbar({
  query,
  onQueryChange,
  onlyFavorites,
  onToggleFavorites,
  onClearSearch,
  total = 0,
}: Props) {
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
      <span className={styles.historyStats}>{total} itens</span>
    </div>
  );
}
