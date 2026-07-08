import { api } from "./api";

export type HistoryItem = {
  _id: string;

  dialect: "vog" | "num";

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
  dialect: "vog" | "num";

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

export const historyApi = {
  async findAll() {
    return api.get<HistoryItem[]>("/history");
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
};
