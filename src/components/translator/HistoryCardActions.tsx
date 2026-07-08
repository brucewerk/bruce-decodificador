import { Pencil, Copy, Star, StarOff, Trash2, Pin, PinOff } from "lucide-react";

import styles from "./Translator.module.css";

type Props = {
  favorite: boolean;
  pinned: boolean;
  onEdit(): void;
  onCopy(): void;
  onFavorite(): void;
  onPin(): void;
  onDelete(): void;
};

export default function HistoryCardActions({
  favorite,
  pinned,
  onEdit,
  onCopy,
  onFavorite,
  onPin,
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
        className={`${styles.historyIconButton} ${favorite ? styles.activeFavorite : ""}`}
        title={favorite ? "Remover dos favoritos" : "Favoritar"}
        onClick={(e) => {
          e.stopPropagation();
          onFavorite();
        }}
      >
        {favorite ? <StarOff size={14} /> : <Star size={14} />}
      </button>

      <button
        className={`${styles.historyIconButton} ${pinned ? styles.activePin : ""}`}
        title={pinned ? "Desafixar" : "Fixar no topo"}
        onClick={(e) => {
          e.stopPropagation();
          onPin();
        }}
      >
        {pinned ? <PinOff size={14} /> : <Pin size={14} />}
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
