import { useCallback, useEffect, useState } from "react";

import { historyApi } from "../services/historyApi";
import {
  toTranslationHistory,
  toTranslationHistoryList,
} from "../services/historyMapper";

import type { CreateHistoryDTO } from "../services/historyApi";

import type { TranslationHistory } from "../types/history";

export function useHistory() {
  const [history, setHistory] = useState<TranslationHistory[]>([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);

    try {
      const data = await historyApi.findAll();

      setHistory(toTranslationHistoryList(data));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const create = useCallback(async (data: CreateHistoryDTO) => {
    const created = await historyApi.create(data);

    const mapped = toTranslationHistory(created);

    setHistory((prev) => [mapped, ...prev]);

    return mapped;
  }, []);

  const toggleFavorite = useCallback(async (id: string) => {
    const updated = await historyApi.toggleFavorite(id);

    const mapped = toTranslationHistory(updated);

    setHistory((prev) => prev.map((item) => (item.id === id ? mapped : item)));
  }, []);

  const remove = useCallback(async (id: string) => {
    await historyApi.delete(id);

    setHistory((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clear = useCallback(async () => {
    await historyApi.clear();

    setHistory([]);
  }, []);

  return {
    history,
    loading,

    reload: load,

    create,

    toggleFavorite,

    remove,

    clear,
  };
}
