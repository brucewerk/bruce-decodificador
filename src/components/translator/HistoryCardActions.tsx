import { Pencil, Copy, Star, StarOff, Trash2 } from "lucide-react";

import styles from "./Translator.module.css";

type Props = {
  favorite: boolean;

  onEdit(): void;

  onCopy(): void;

  onFavorite(): void;

  onDelete(): void;
};

export default function HistoryCardActions({
  favorite,
  onEdit,
  onCopy,
  onFavorite,
  onDelete,
}: Props) {
  return (
    <div className={styles.historyButtons}>
      <button
        className={styles.historyIconButton}
        title="Editar título"
        onClick={(e) => {
          e.stopPropagation();
          onEdit();
        }}
      >
        <Pencil size={14} />
      </button>

      <button
        className={styles.historyIconButton}
        title="Copiar tradução"
        onClick={(e) => {
          e.stopPropagation();
          onCopy();
        }}
      >
        <Copy size={14} />
      </button>

      <button
        className={styles.historyIconButton}
        title={favorite ? "Remover dos favoritos" : "Favoritar"}
        onClick={(e) => {
          e.stopPropagation();
          onFavorite();
        }}
      >
        {favorite ? <StarOff size={14} /> : <Star size={14} />}
      </button>

      <button
        className={styles.historyIconButton}
        title="Excluir"
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}
