import History from "../models/History";

export async function saveHistory(data: any) {
  return await History.create(data);
}

export async function getHistory() {
  return await History.find().sort({ createdAt: -1 });
}

export async function toggleFavorite(id: string) {
  const item = await History.findById(id);
  if (!item) return null;

  item.favorite = !item.favorite;
  return await item.save();
}
