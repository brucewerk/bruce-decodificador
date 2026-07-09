import History from "../models/History";
import { NotFoundError } from "../types/errors";
import { ensureConnection } from "../config/database";
import type {
  CreateHistoryDTO,
  UpdateHistoryDTO,
  PaginationDTO,
} from "../schemas/history.schema";

class HistoryService {
  private async ensureConnection() {
    try {
      await ensureConnection();
    } catch (error) {
      console.error("❌ Falha ao conectar ao MongoDB:", error);
      throw new Error("Erro de conexão com o banco de dados");
    }
  }

  async findAllPaginated(params: PaginationDTO) {
    await this.ensureConnection();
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
    await this.ensureConnection();
    return History.find().sort({ pinned: -1, createdAt: -1 });
  }

  async create(data: CreateHistoryDTO) {
    await this.ensureConnection();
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
    await this.ensureConnection();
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
    await this.ensureConnection();
    const item = await History.findById(id);

    if (!item) {
      throw new NotFoundError("Registro");
    }

    item.favorite = !item.favorite;
    await item.save();

    return item;
  }

  async togglePinned(id: string) {
    await this.ensureConnection();
    const item = await History.findById(id);

    if (!item) {
      throw new NotFoundError("Registro");
    }

    item.pinned = !item.pinned;
    await item.save();

    return item;
  }

  async delete(id: string) {
    await this.ensureConnection();
    const item = await History.findByIdAndDelete(id);

    if (!item) {
      throw new NotFoundError("Registro");
    }

    return item;
  }

  async deleteAll() {
    await this.ensureConnection();
    return History.deleteMany({});
  }

  async count() {
    await this.ensureConnection();
    return History.countDocuments();
  }
}

export default new HistoryService();
