import { useMemo, useState } from "react";

import type { TranslationHistory } from "../types/history";

export function useHistorySearch(history: TranslationHistory[]) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase();

    if (!value) {
      return history;
    }

    return history.filter((item) => {
      return (
        item.input.toLowerCase().includes(value) ||
        item.output.toLowerCase().includes(value) ||
        item.title.toLowerCase().includes(value) ||
        item.tags.some((tag) => tag.toLowerCase().includes(value))
      );
    });
  }, [history, query]);

  return {
    query,
    setQuery,
    filtered,
  };
}
