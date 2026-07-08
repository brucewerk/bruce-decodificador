import { useCallback, useEffect, useState } from "react";
import { historyApi } from "../services/historyApi";
import type {
  HistoryItem,
  CreateHistoryDTO,
  UpdateHistoryDTO,
  HistoryFilters,
} from "../services/historyApi";
import { notify } from "../services/notify";

export function useHistory() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0); // Força recarga

  const load = useCallback(async (filters?: HistoryFilters) => {
    setLoading(true);
    try {
      const data = await historyApi.findAll(filters);

      if (Array.isArray(data)) {
        setHistory(data);
        setTotal(data.length);
        setTotalPages(1);
      } else {
        setHistory(data.items);
        setTotal(data.total);
        setPage(data.page);
        setTotalPages(data.totalPages);
      }
    } catch (error) {
      console.error("Erro ao carregar histórico:", error);
      notify.error("Erro ao carregar histórico");
    } finally {
      setLoading(false);
    }
  }, []);

  const loadPage = useCallback(
    (newPage: number) => {
      load({
        page: newPage,
        limit,
        search: search || undefined,
        onlyFavorites,
      });
    },
    [load, limit, search, onlyFavorites],
  );

  useEffect(() => {
    load({
      page: 1,
      limit,
      search: search || undefined,
      onlyFavorites,
    });
  }, [load, limit, search, onlyFavorites, refreshKey]);

  const create = useCallback(async (data: CreateHistoryDTO) => {
    try {
      const created = await historyApi.create(data);
      setHistory((prev) => [created, ...prev]);
      setTotal((prev) => prev + 1);
      // Recarrega para garantir consistência
      setRefreshKey((prev) => prev + 1);
      return created;
    } catch (error) {
      console.error("Erro ao salvar:", error);
      throw error;
    }
  }, []);

  const update = useCallback(async (id: string, data: UpdateHistoryDTO) => {
    try {
      const updated = await historyApi.update(id, data);
      setHistory((prev) =>
        prev.map((item) => (item._id === id ? updated : item)),
      );
      return updated;
    } catch (error) {
      console.error("Erro ao atualizar:", error);
      throw error;
    }
  }, []);

  const toggleFavorite = useCallback(async (id: string) => {
    try {
      setLoading(true);
      const updated = await historyApi.toggleFavorite(id);

      // Atualiza o estado local
      setHistory((prev) => {
        const newHistory = prev.map((item) =>
          item._id === id ? updated : item,
        );
        return newHistory;
      });

      // Notifica o usuário
      notify.success(
        updated.favorite
          ? "⭐ Adicionado aos favoritos!"
          : "⭐ Removido dos favoritos",
      );

      // Recarrega para garantir consistência com o backend
      setRefreshKey((prev) => prev + 1);

      return updated;
    } catch (error) {
      console.error("Erro ao favoritar:", error);
      notify.error("Erro ao favoritar");
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const togglePinned = useCallback(async (id: string) => {
    try {
      setLoading(true);
      const updated = await historyApi.togglePinned(id);

      // Atualiza o estado local
      setHistory((prev) => {
        const newHistory = prev.map((item) =>
          item._id === id ? updated : item,
        );
        return newHistory;
      });

      // Notifica o usuário
      notify.success(updated.pinned ? "📌 Fixado!" : "📌 Desfixado");

      // Recarrega para garantir consistência com o backend
      setRefreshKey((prev) => prev + 1);

      return updated;
    } catch (error) {
      console.error("Erro ao fixar:", error);
      notify.error("Erro ao fixar");
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const remove = useCallback(async (id: string) => {
    try {
      await historyApi.delete(id);
      setHistory((prev) => prev.filter((item) => item._id !== id));
      setTotal((prev) => prev - 1);
      notify.success("Item removido");
    } catch (error) {
      console.error("Erro ao deletar:", error);
      notify.error("Erro ao deletar");
      throw error;
    }
  }, []);

  const clear = useCallback(async () => {
    try {
      await historyApi.clear();
      setHistory([]);
      setTotal(0);
      notify.success("Histórico limpo");
    } catch (error) {
      console.error("Erro ao limpar:", error);
      notify.error("Erro ao limpar histórico");
    }
  }, []);

  const refresh = useCallback(() => {
    setRefreshKey((prev) => prev + 1);
  }, []);

  return {
    history,
    loading,
    total,
    page,
    limit,
    totalPages,
    search,
    setSearch,
    onlyFavorites,
    setOnlyFavorites,
    reload: refresh,
    loadPage,
    create,
    update,
    toggleFavorite,
    togglePinned,
    remove,
    clear,
  };
}
