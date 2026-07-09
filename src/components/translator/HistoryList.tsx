import { History, Loader2 } from "lucide-react";
import { useEffect, useRef, useCallback } from "react";
import styles from "./Translator.module.css";
import HistoryCard from "./HistoryCard";
import type { HistoryItem } from "../../services/historyApi";

type Props = {
  favorites: HistoryItem[];
  history: HistoryItem[];
  loading?: boolean;
  totalPages?: number;
  currentPage?: number;
  hasMore?: boolean;
  onPageChange?: (page: number) => void;
  onLoadMore?: () => void;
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
  hasMore = false,
  onPageChange,
  onLoadMore,
  onLoad,
  onFavorite,
  onPin,
  onDelete,
  onClear,
  onUpdate,
}: Props) {
  const loaderRef = useRef<HTMLDivElement>(null);

  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const target = entries[0];
      if (target.isIntersecting && hasMore && !loading && onLoadMore) {
        onLoadMore();
      }
    },
    [hasMore, loading, onLoadMore],
  );

  useEffect(() => {
    const option = {
      root: null,
      rootMargin: "20px",
      threshold: 0.1,
    };
    const observer = new IntersectionObserver(handleObserver, option);
    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }
    return () => observer.disconnect();
  }, [handleObserver]);

  const hasPinned = favorites.some((item) => item.pinned);
  const hasFavorites = favorites.some((item) => !item.pinned);

  return (
    <>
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

      <div className={styles.history}>
        <div className={styles.historyHeader}>
          <h3>
            <History size={14} /> Histórico
          </h3>
          {history.length > 0 && (
            <span className={styles.historyCount}>{history.length} itens</span>
          )}
        </div>

        {loading && history.length === 0 ? (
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

            {/* Loader para scroll infinito */}
            {hasMore && (
              <div ref={loaderRef} className={styles.loadMoreTrigger}>
                {loading && (
                  <div className={styles.loadingMore}>
                    <Loader2 className={styles.spinner} size={16} />
                    <span>Carregando mais...</span>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
