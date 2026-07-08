import { History, Loader2 } from "lucide-react";
import styles from "./Translator.module.css";
import HistoryCard from "./HistoryCard";
import type { HistoryItem } from "../../services/historyApi";

type Props = {
  favorites: HistoryItem[];
  history: HistoryItem[];
  loading?: boolean;
  totalPages?: number;
  currentPage?: number;
  onPageChange?: (page: number) => void;
  onLoad(item: HistoryItem): void;
  onFavorite(id: string): void;
  onPin(id: string): void;
  onDelete(id: string): void;
  onClear(): void;
  onUpdate(
    id: string,
    data: {
      title?: string;
      tags?: string[];
    },
  ): Promise<unknown>;
};

export default function HistoryList({
  favorites,
  history,
  loading = false,
  totalPages = 1,
  currentPage = 1,
  onPageChange,
  onLoad,
  onFavorite,
  onPin,
  onDelete,
  onClear,
  onUpdate,
}: Props) {
  const hasPinned = favorites.some((item) => item.pinned);
  const hasFavorites = favorites.some((item) => !item.pinned);

  return (
    <>
      {/* Pinned items - sempre primeiro */}
      {hasPinned && (
        <div className={styles.history}>
          <div className={styles.historyHeader}>
            <h3>📌 Fixados</h3>
          </div>
          <div className={styles.historyList}>
            {favorites
              .filter((item) => item.pinned)
              .map((item) => (
                <HistoryCard
                  key={item._id}
                  item={item}
                  favorite={item.favorite}
                  onLoad={onLoad}
                  onFavorite={onFavorite}
                  onPin={onPin}
                  onDelete={onDelete}
                  onUpdate={onUpdate}
                />
              ))}
          </div>
        </div>
      )}

      {/* Favorite items - depois dos pinned */}
      {hasFavorites && (
        <div className={styles.history}>
          <div className={styles.historyHeader}>
            <h3>⭐ Favoritos</h3>
            <button onClick={onClear}>🧹 Limpar tudo</button>
          </div>
          <div className={styles.historyList}>
            {favorites
              .filter((item) => !item.pinned)
              .map((item) => (
                <HistoryCard
                  key={item._id}
                  item={item}
                  favorite={true}
                  onLoad={onLoad}
                  onFavorite={onFavorite}
                  onPin={onPin}
                  onDelete={onDelete}
                  onUpdate={onUpdate}
                />
              ))}
          </div>
        </div>
      )}

      {/* Normal history */}
      <div className={styles.history}>
        <div className={styles.historyHeader}>
          <h3>
            <History size={14} /> Histórico
          </h3>
          {history.length > 0 && (
            <span className={styles.historyCount}>{history.length} itens</span>
          )}
        </div>

        {loading ? (
          <div className={styles.loadingState}>
            <Loader2 className={styles.spinner} size={24} />
            <span>Carregando histórico...</span>
          </div>
        ) : (
          <div className={styles.historyList}>
            {history.length === 0 && !favorites.length && (
              <div className={styles.emptyHistory}>
                <History size={32} opacity={0.3} />
                <p>Nenhuma tradução salva.</p>
                <span>Traduza um texto e salve para aparecer aqui.</span>
              </div>
            )}

            {history.map((item) => (
              <HistoryCard
                key={item._id}
                item={item}
                favorite={false}
                onLoad={onLoad}
                onFavorite={onFavorite}
                onPin={onPin}
                onDelete={onDelete}
                onUpdate={onUpdate}
              />
            ))}
          </div>
        )}

        {totalPages > 1 && onPageChange && (
          <div className={styles.pagination}>
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage <= 1}
            >
              ← Anterior
            </button>
            <span>
              {currentPage} de {totalPages}
            </span>
            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}
            >
              Próxima →
            </button>
          </div>
        )}
      </div>
    </>
  );
}
