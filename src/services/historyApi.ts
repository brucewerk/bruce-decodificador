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

  createdAt: string;
};

export type CreateHistoryDTO = {
  dialect: "vog" | "num";

  mode: "encode" | "decode";

  input: string;

  output: string;

  title?: string;

  tags?: string[];

  favorite?: boolean;
};

export const historyApi = {
  findAll() {
    return api.get<HistoryItem[]>("/history");
  },

  create(data: CreateHistoryDTO) {
    return api.post<HistoryItem>("/history", data);
  },

  toggleFavorite(id: string) {
    return api.patch<HistoryItem>(`/history/${id}/favorite`);
  },

  delete(id: string) {
    return api.delete<void>(`/history/${id}`);
  },

  clear() {
    return api.delete<void>("/history");
  },
};
