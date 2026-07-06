import { History, Star, StarOff, Trash2 } from "lucide-react";

import styles from "./Translator.module.css";

import type { TranslationHistory } from "../../types/history";

type Props = {
  favorites: TranslationHistory[];
  history: TranslationHistory[];

  onLoad(item: TranslationHistory): void;

  onFavorite(id: string): void;

  onDelete(id: string): void;

  onClear(): void;
};

export default function HistoryList({
  favorites,
  history,

  onLoad,

  onFavorite,

  onDelete,

  onClear,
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
              <div
                key={item.id}
                className={styles.historyItem}
                onClick={() => onLoad(item)}
              >
                <strong>
                  ⭐ {item.mode.toUpperCase()} - {item.dialect.toUpperCase()}
                </strong>

                <span>{item.input}</span>

                <small>{item.output}</small>

                <div className={styles.historyButtons}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onFavorite(item.id);
                    }}
                  >
                    <StarOff size={14} />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(item.id);
                    }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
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
          {history.length === 0 && (
            <div className={styles.emptyHistory}>Nenhuma tradução salva.</div>
          )}

          {history.map((item) => (
            <div
              key={item.id}
              className={styles.historyItem}
              onClick={() => onLoad(item)}
            >
              <strong>
                {item.mode.toUpperCase()} - {item.dialect.toUpperCase()}
              </strong>

              <span>{item.input}</span>

              <small>{item.output}</small>

              <div className={styles.historyButtons}>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onFavorite(item.id);
                  }}
                >
                  <Star size={14} />
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(item.id);
                  }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
