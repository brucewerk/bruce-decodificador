import { useState } from "react";

import styles from "./Translator.module.css";

type Props = {
  tags: string[];

  onChange(tags: string[]): void;
};

export default function HistoryTagsEditor({ tags, onChange }: Props) {
  const [value, setValue] = useState("");

  function addTag() {
    const tag = value.trim();

    if (!tag) {
      return;
    }

    if (tags.includes(tag)) {
      setValue("");
      return;
    }

    onChange([...tags, tag]);

    setValue("");
  }

  function removeTag(tag: string) {
    onChange(tags.filter((t) => t !== tag));
  }

  return (
    <div className={styles.tagsEditor}>
      <div className={styles.tagsList}>
        {tags.map((tag) => (
          <span key={tag} className={styles.tagChip}>
            {tag}

            <button type="button" onClick={() => removeTag(tag)}>
              ×
            </button>
          </span>
        ))}
      </div>

      <div className={styles.tagsInputRow}>
        <input
          value={value}
          placeholder="Adicionar tag..."
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addTag();
            }
          }}
        />

        <button type="button" onClick={addTag}>
          +
        </button>
      </div>
    </div>
  );
}
