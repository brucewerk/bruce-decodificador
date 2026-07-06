import History from "../models/History";

export interface CreateHistoryDTO {
  dialect: "vog" | "num";
  mode: "encode" | "decode";
  input: string;
  output: string;
  title?: string;
  tags?: string[];
  favorite?: boolean;
}

export interface UpdateHistoryDTO {
  title?: string;
  tags?: string[];
}

class HistoryService {
  async findAll() {
    return History.find().sort({
      createdAt: -1,
    });
  }

  async create(data: CreateHistoryDTO) {
    return History.create({
      title: data.title ?? "",

      dialect: data.dialect,

      mode: data.mode,

      input: data.input,

      output: data.output,

      tags: data.tags ?? [],

      favorite: data.favorite ?? false,
    });
  }

  async update(id: string, data: UpdateHistoryDTO) {
    const item = await History.findById(id);

    if (!item) {
      throw new Error("Registro não encontrado.");
    }

    if (data.title !== undefined) {
      item.title = data.title;
    }

    if (data.tags !== undefined) {
      item.tags = data.tags;
    }

    await item.save();

    return item;
  }

  async toggleFavorite(id: string) {
    const item = await History.findById(id);

    if (!item) {
      throw new Error("Registro não encontrado.");
    }

    item.favorite = !item.favorite;

    await item.save();

    return item;
  }

  async delete(id: string) {
    return History.findByIdAndDelete(id);
  }

  async deleteAll() {
    return History.deleteMany({});
  }
}

export default new HistoryService();
