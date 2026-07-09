import { api } from "./api";
import type { PaginatedResponse } from "./api";

export type HistoryItem = {
  _id: string;
  dialect: "vog" | "num" | "base64" | "rot13" | "morse";
  mode: "encode" | "decode";
  input: string;
  output: string;
  title: string;
  tags: string[];
  favorite: boolean;
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CreateHistoryDTO = {
  dialect: "vog" | "num" | "base64" | "rot13" | "morse";
  mode: "encode" | "decode";
  input: string;
  output: string;
  title?: string;
  tags?: string[];
  favorite?: boolean;
  pinned?: boolean;
};

export type UpdateHistoryDTO = {
  title?: string;
  tags?: string[];
};

export interface HistoryFilters {
  page?: number;
  limit?: number;
  search?: string;
  onlyFavorites?: boolean;
}

export const historyApi = {
  async findAll(filters?: HistoryFilters) {
    const params = new URLSearchParams();
    if (filters?.page) params.append("page", String(filters.page));
    if (filters?.limit) params.append("limit", String(filters.limit));
    if (filters?.search) params.append("search", filters.search);
    if (filters?.onlyFavorites) params.append("onlyFavorites", "true");

    const query = params.toString() ? `?${params.toString()}` : "";
    // O api.ts vai montar: baseUrl + /history + query
    return api.get<PaginatedResponse<HistoryItem> | HistoryItem[]>(
      `/history${query}`,
    );
  },

  async create(data: CreateHistoryDTO) {
    return api.post<HistoryItem>("/history", data);
  },

  async update(id: string, data: UpdateHistoryDTO) {
    return api.patch<HistoryItem>(`/history/${id}`, data);
  },

  async toggleFavorite(id: string) {
    return api.patch<HistoryItem>(`/history/${id}/favorite`);
  },

  async togglePinned(id: string) {
    return api.patch<HistoryItem>(`/history/${id}/pin`);
  },

  async delete(id: string) {
    return api.delete<void>(`/history/${id}`);
  },

  async clear() {
    return api.delete<void>("/history");
  },

  async getStats() {
    return api.get<{ total: number }>("/history/stats");
  },
};
