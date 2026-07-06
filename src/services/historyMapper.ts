import type { HistoryItem } from "./historyApi";
import type { TranslationHistory } from "../types/history";

export function toTranslationHistory(item: HistoryItem): TranslationHistory {
  return {
    id: item._id,
    dialect: item.dialect,
    mode: item.mode,
    input: item.input,
    output: item.output,
    title: item.title,
    tags: item.tags,
    favorite: item.favorite,
    createdAt: new Date(item.createdAt),
  };
}

export function toTranslationHistoryList(
  items: HistoryItem[],
): TranslationHistory[] {
  return items.map(toTranslationHistory);
}
