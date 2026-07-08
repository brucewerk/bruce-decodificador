import { useMemo, useState } from "react";
import type { HistoryItem } from "../services/historyApi";

export function useHistorySearch(history: HistoryItem[]) {
  const [query, setQuery] = useState("");
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();

    return history.filter((item) => {
      if (onlyFavorites && !item.favorite) {
        return false;
      }

      if (!search) {
        return true;
      }

      const title = (item.title ?? "").toLowerCase();
      const input = item.input.toLowerCase();
      const output = item.output.toLowerCase();
      const tags = (item.tags ?? []).join(" ").toLowerCase();

      return (
        title.includes(search) ||
        input.includes(search) ||
        output.includes(search) ||
        tags.includes(search)
      );
    });
  }, [history, query, onlyFavorites]);

  function toggleFavorites() {
    setOnlyFavorites((prev) => !prev);
  }

  function clearSearch() {
    setQuery("");
    setOnlyFavorites(false);
  }

  return {
    query,
    setQuery,
    onlyFavorites,
    toggleFavorites,
    clearSearch,
    filtered,
  };
}
