import History from "../models/History";
import { NotFoundError } from "../types/errors";
import type {
  CreateHistoryDTO,
  UpdateHistoryDTO,
  PaginationDTO,
} from "../schemas/history.schema";

class HistoryService {
  async findAllPaginated(params: PaginationDTO) {
    const { page, limit, search, onlyFavorites } = params;
    const skip = (page - 1) * limit;

    const query: any = {};

    if (onlyFavorites) {
      query.favorite = true;
    }

    if (search) {
      const searchRegex = new RegExp(search, "i");
      query.$or = [
        { input: searchRegex },
        { output: searchRegex },
        { title: searchRegex },
        { tags: { $in: [searchRegex] } },
      ];
    }

    const [items, total] = await Promise.all([
      History.find(query)
        .sort({ pinned: -1, createdAt: -1 })
        .skip(skip)
        .limit(limit),
      History.countDocuments(query),
    ]);

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findAll() {
    return History.find().sort({ pinned: -1, createdAt: -1 });
  }

  async create(data: CreateHistoryDTO) {
    // Validação adicional para garantir que o dialect é válido
    const validDialects = ["vog", "num", "base64", "rot13", "morse"];
    if (!validDialects.includes(data.dialect)) {
      throw new Error(`Dialeto inválido: ${data.dialect}`);
    }

    return History.create({
      title: data.title ?? "",
      dialect: data.dialect,
      mode: data.mode,
      input: data.input,
      output: data.output,
      tags: data.tags ?? [],
      favorite: data.favorite ?? false,
      pinned: data.pinned ?? false,
    });
  }

  async update(id: string, data: UpdateHistoryDTO) {
    const item = await History.findById(id);

    if (!item) {
      throw new NotFoundError("Registro");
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
      throw new NotFoundError("Registro");
    }

    item.favorite = !item.favorite;
    await item.save();

    return item;
  }

  async togglePinned(id: string) {
    const item = await History.findById(id);

    if (!item) {
      throw new NotFoundError("Registro");
    }

    item.pinned = !item.pinned;
    await item.save();

    return item;
  }

  async delete(id: string) {
    const item = await History.findByIdAndDelete(id);

    if (!item) {
      throw new NotFoundError("Registro");
    }

    return item;
  }

  async deleteAll() {
    return History.deleteMany({});
  }

  async count() {
    return History.countDocuments();
  }
}

export default new HistoryService();
