import { useMemo, useState } from "react";

import type { TranslationHistory } from "../types/history";

export function useHistorySearch(history: TranslationHistory[]) {
  const [query, setQuery] = useState("");

  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase();

    return history.filter((item) => {
      if (onlyFavorites && !item.favorite) {
        return false;
      }

      if (!value) {
        return true;
      }

      return (
        item.input.toLowerCase().includes(value) ||
        item.output.toLowerCase().includes(value) ||
        item.title.toLowerCase().includes(value) ||
        item.tags.some((tag) => tag.toLowerCase().includes(value))
      );
    });
  }, [history, query, onlyFavorites]);

  function toggleFavorites() {
    setOnlyFavorites((v) => !v);
  }

  return {
    query,
    setQuery,

    onlyFavorites,

    toggleFavorites,

    filtered,
  };
}
