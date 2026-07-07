import { useState } from "react";
import { History, Star, StarOff, Trash2, Pencil, Check, X } from "lucide-react";

import styles from "./Translator.module.css";

import type { HistoryItem } from "../../services/historyApi";

type Props = {
  favorites: HistoryItem[];
  history: HistoryItem[];

  onLoad(item: HistoryItem): void;

  onFavorite(id: string): void;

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

  onDelete,

  onClear,

  onUpdate,
}: Props) {
  const [editingId, setEditingId] = useState("");

  const [editingTitle, setEditingTitle] = useState("");

  async function saveTitle(id: string) {
    await onUpdate(id, {
      title: editingTitle.trim(),
    });

    setEditingId("");
    setEditingTitle("");
  }

  function renderItem(item: HistoryItem, favorite: boolean) {
    return (
      <div
        key={item._id}
        className={styles.historyItem}
        onClick={() => onLoad(item)}
      >
        <strong>
          {favorite ? "⭐ " : ""}
          {item.mode.toUpperCase()} - {item.dialect.toUpperCase()}
        </strong>

        {editingId === item._id ? (
          <div className={styles.historyEditRow}>
            <label
              htmlFor={`history-title-${item._id}`}
              className={styles.historyEditLabel}
            >
              Editar título
            </label>
            <input
              id={`history-title-${item._id}`}
              autoFocus
              value={editingTitle}
              onChange={(e) => setEditingTitle(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  saveTitle(item._id);
                }

                if (e.key === "Escape") {
                  setEditingId("");
                  setEditingTitle("");
                }
              }}
              className={styles.historyInput}
              placeholder="Digite um título"
              title="Digite um título"
            />

            <button
              title="Salvar título"
              onClick={(e) => {
                e.stopPropagation();
                saveTitle(item._id);
              }}
            >
              <Check size={14} />
            </button>

            <button
              title="Cancelar edição"
              onClick={(e) => {
                e.stopPropagation();
                setEditingId("");
                setEditingTitle("");
              }}
            >
              <X size={14} />
            </button>
          </div>
        ) : (
          <>
            {item.title && (
              <div className={styles.historyTitle}>{item.title}</div>
            )}
            <span>{item.input}</span>

            <small>{item.output}</small>
          </>
        )}

        <div className={styles.historyButtons}>
          <button
            onClick={(e) => {
              e.stopPropagation();

              if (editingId === item._id) {
                return;
              }

              setEditingId(item._id);
              setEditingTitle(item.title ?? "");
            }}
            title="Editar título"
          >
            <Pencil size={14} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onFavorite(item._id);
            }}
            title={favorite ? "Remover dos favoritos" : "Favoritar"}
          >
            {favorite ? <StarOff size={14} /> : <Star size={14} />}
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(item._id);
            }}
            title="Excluir"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {favorites.length > 0 && (
        <div className={styles.history}>
          <div className={styles.historyHeader}>
            <h3>⭐ Favoritos</h3>

            <button onClick={onClear}>🧹 Limpar tudo</button>
          </div>

          <div className={styles.historyList}>
            {favorites.map((item) => renderItem(item, true))}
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

          {history.map((item) => renderItem(item, false))}
        </div>
      </div>
    </>
  );
}
