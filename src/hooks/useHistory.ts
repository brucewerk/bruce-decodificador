import { useCallback, useEffect, useState } from "react";

import { historyApi } from "../services/historyApi";

import type {
  HistoryItem,
  CreateHistoryDTO,
  UpdateHistoryDTO,
} from "../services/historyApi";

export function useHistory() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);

    try {
      const data = await historyApi.findAll();
      setHistory(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const create = useCallback(async (data: CreateHistoryDTO) => {
    const created = await historyApi.create(data);

    setHistory((prev) => [created, ...prev]);

    return created;
  }, []);

  const update = useCallback(async (id: string, data: UpdateHistoryDTO) => {
    const updated = await historyApi.update(id, data);

    setHistory((prev) =>
      prev.map((item) => (item._id === id ? updated : item)),
    );

    return updated;
  }, []);

  const toggleFavorite = useCallback(async (id: string) => {
    const updated = await historyApi.toggleFavorite(id);

    setHistory((prev) =>
      prev.map((item) => (item._id === id ? updated : item)),
    );
  }, []);

  const remove = useCallback(async (id: string) => {
    await historyApi.delete(id);

    setHistory((prev) => prev.filter((item) => item._id !== id));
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
    update,

    toggleFavorite,

    remove,

    clear,
  };
}
