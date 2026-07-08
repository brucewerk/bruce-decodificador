import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";

import styles from "./Translator.module.css";

import ConfirmDialog from "../common/ConfirmDialog";
import Toast from "../common/Toast";
import HistoryCardActions from "./HistoryCardActions";
import HistoryTagsEditor from "./HistoryTagsEditor";

import { formatRelativeDate } from "../../utils/date";

import type { HistoryItem } from "../../services/historyApi";

type Props = {
  item: HistoryItem;
  favorite: boolean;

  onLoad(item: HistoryItem): void;

  onFavorite(id: string): void;

  onDelete(id: string): void;

  onUpdate(
    id: string,
    data: {
      title?: string;
      tags?: string[];
    },
  ): Promise<unknown>;
};

export default function HistoryCard({
  item,
  favorite,
  onLoad,
  onFavorite,
  onDelete,
  onUpdate,
}: Props) {
  const [editing, setEditing] = useState(false);

  const [title, setTitle] = useState(item.title ?? "");

  const [tags, setTags] = useState<string[]>(item.tags ?? []);

  const [confirmOpen, setConfirmOpen] = useState(false);

  const [toastOpen, setToastOpen] = useState(false);

  useEffect(() => {
    if (!toastOpen) {
      return;
    }

    const timer = window.setTimeout(() => {
      setToastOpen(false);
    }, 2000);

    return () => window.clearTimeout(timer);
  }, [toastOpen]);

  useEffect(() => {
    setTitle(item.title ?? "");
    setTags(item.tags ?? []);
  }, [item]);

  async function save() {
    await onUpdate(item._id, {
      title: title.trim(),
      tags,
    });

    setEditing(false);
  }

  function cancel() {
    setTitle(item.title ?? "");
    setTags(item.tags ?? []);
    setEditing(false);
  }

  function remove() {
    setConfirmOpen(false);
    onDelete(item._id);
  }

  async function copyTranslation() {
    try {
      await navigator.clipboard.writeText(item.output);
      setToastOpen(true);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <>
      <div className={styles.historyItem} onClick={() => onLoad(item)}>
        <strong>
          {favorite ? "⭐ " : ""}
          {item.mode.toUpperCase()} · {item.dialect.toUpperCase()}
        </strong>

        {editing ? (
          <>
            <div className={styles.historyEditRow}>
              <input
                autoFocus
                className={styles.historyInput}
                value={title}
                placeholder="Digite um título"
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => setTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    save();
                  }

                  if (e.key === "Escape") {
                    cancel();
                  }
                }}
              />

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  save();
                }}
                title="Salvar"
              >
                <Check size={14} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  cancel();
                }}
                title="Cancelar"
              >
                <X size={14} />
              </button>
            </div>

            <HistoryTagsEditor tags={tags} onChange={setTags} />
          </>
        ) : (
          <>
            {item.title && (
              <div className={styles.historyTitle}>{item.title}</div>
            )}

            <span>{item.input}</span>

            <small>{item.output}</small>

            {item.tags.length > 0 && (
              <div className={styles.tagsList}>
                {item.tags.map((tag) => (
                  <span key={tag} className={styles.tagChip}>
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className={styles.historyDate}>
              {formatRelativeDate(item.createdAt)}
            </div>
          </>
        )}

        <HistoryCardActions
          favorite={favorite}
          pinned={item.pinned}
          onEdit={() => {
            setEditing(true);
            setTitle(item.title ?? "");
            setTags(item.tags ?? []);
          }}
          onCopy={copyTranslation}
          onFavorite={() => onFavorite(item._id)}
          onPin={() => {}}
          onDelete={() => setConfirmOpen(true)}
        />
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Excluir tradução"
        message={`Deseja realmente excluir "${item.title || item.input}"?`}
        confirmText="Excluir"
        cancelText="Cancelar"
        onConfirm={remove}
        onCancel={() => setConfirmOpen(false)}
      />

      <Toast
        open={toastOpen}
        type="success"
        message="Tradução copiada para a área de transferência."
      />
    </>
  );
}
