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
  const [refreshKey, setRefreshKey] = useState(0);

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

      setHistory((prev) => {
        const newHistory = prev.map((item) =>
          item._id === id ? updated : item,
        );
        return newHistory;
      });

      notify.success(
        updated.favorite
          ? "⭐ Adicionado aos favoritos!"
          : "⭐ Removido dos favoritos",
      );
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

      setHistory((prev) => {
        const newHistory = prev.map((item) =>
          item._id === id ? updated : item,
        );
        return newHistory;
      });

      notify.success(updated.pinned ? "📌 Fixado!" : "📌 Desfixado");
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

  // Exportar histórico como JSON
  const exportHistory = useCallback(() => {
    try {
      const data = JSON.stringify(history, null, 2);
      const blob = new Blob([data], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `bruce-history-${new Date().toISOString().split("T")[0]}.json`;
      link.click();
      URL.revokeObjectURL(url);
      notify.success("Histórico exportado como JSON!");
    } catch (error) {
      console.error("Erro ao exportar:", error);
      notify.error("Erro ao exportar histórico");
    }
  }, [history]);

  // Exportar histórico como CSV
  const exportAsCSV = useCallback(() => {
    try {
      const headers = [
        "ID",
        "Dialeto",
        "Modo",
        "Entrada",
        "Saída",
        "Título",
        "Tags",
        "Favorito",
        "Pin",
        "Data",
      ];
      const rows = history.map((item) => [
        item._id,
        item.dialect,
        item.mode,
        item.input,
        item.output,
        item.title || "",
        (item.tags || []).join("; "),
        item.favorite ? "Sim" : "Não",
        item.pinned ? "Sim" : "Não",
        new Date(item.createdAt).toLocaleString(),
      ]);

      const csv = [
        headers.join(","),
        ...rows.map((row) =>
          row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","),
        ),
      ].join("\n");

      const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `bruce-history-${new Date().toISOString().split("T")[0]}.csv`;
      link.click();
      URL.revokeObjectURL(url);
      notify.success("Histórico exportado como CSV!");
    } catch (error) {
      console.error("Erro ao exportar CSV:", error);
      notify.error("Erro ao exportar CSV");
    }
  }, [history]);

  // Importar histórico
  const importHistory = useCallback(
    async (file: File) => {
      try {
        const text = await file.text();
        const data = JSON.parse(text);

        if (!Array.isArray(data)) {
          throw new Error("Formato inválido");
        }

        let imported = 0;
        for (const item of data) {
          try {
            await create({
              dialect: item.dialect || "vog",
              mode: item.mode || "encode",
              input: item.input || "",
              output: item.output || "",
              title: item.title || "",
              tags: item.tags || [],
            });
            imported++;
          } catch (e) {
            console.error("Erro ao importar item:", e);
          }
        }

        notify.success(`${imported} de ${data.length} itens importados!`);
        refresh();
      } catch (error) {
        console.error("Erro ao importar:", error);
        notify.error("Erro ao importar histórico");
      }
    },
    [create, refresh],
  );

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
    exportHistory,
    exportAsCSV,
    importHistory,
  };
}
