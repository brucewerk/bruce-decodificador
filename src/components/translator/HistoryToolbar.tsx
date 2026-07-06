import styles from "./Translator.module.css";

type Props = {
  query: string;
  onQueryChange(value: string): void;
  onlyFavorites: boolean;
  onToggleFavorites(): void;
  onClear(): void;
};

export default function HistoryToolbar({
  query,
  onQueryChange,
  onlyFavorites,
  onToggleFavorites,
  onClear,
}: Props) {
  return (
    <div className={styles.historyToolbar}>
      <input
        type="text"
        placeholder="🔍 Pesquisar..."
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />

      <button onClick={onToggleFavorites}>
        {onlyFavorites ? "⭐ Todos" : "⭐ Favoritos"}
      </button>

      <button onClick={onClear}>🧹 Limpar</button>
    </div>
  );
}
