import { History } from "lucide-react";

import styles from "./Translator.module.css";

import HistoryCard from "./HistoryCard";

import type { HistoryItem } from "../../services/historyApi";

type Props = {
  favorites: HistoryItem[];
  history: HistoryItem[];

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
  onLoad,
  onFavorite,
  onPin,
  onDelete,
  onClear,
  onUpdate,
}: Props) {
  return (
    <>
      {favorites.length > 0 && (
        <div className={styles.history}>
          <div className={styles.historyHeader}>
            <h3>⭐ Favoritos</h3>

            <button onClick={onClear}>🧹 Limpar tudo</button>
          </div>

          <div className={styles.historyList}>
            {favorites.map((item) => (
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
        </div>

        <div className={styles.historyList}>
          {history.length === 0 && (
            <div className={styles.emptyHistory}>Nenhuma tradução salva.</div>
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
      </div>
    </>
  );
}
