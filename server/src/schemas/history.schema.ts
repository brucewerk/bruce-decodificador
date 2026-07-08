import { z } from "zod";

export const DialectSchema = z.enum(["vog", "num", "base64", "rot13", "morse"]);
export const ModeSchema = z.enum(["encode", "decode"]);

export const CreateHistorySchema = z.object({
  dialect: DialectSchema,
  mode: ModeSchema,
  input: z.string().min(1, "Input é obrigatório"),
  output: z.string().min(1, "Output é obrigatório"),
  title: z.string().optional().default(""),
  tags: z.array(z.string()).optional().default([]),
  favorite: z.boolean().optional().default(false),
  pinned: z.boolean().optional().default(false),
});

export const UpdateHistorySchema = z.object({
  title: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

export const PaginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().optional(),
  onlyFavorites: z.coerce.boolean().default(false),
});

export type CreateHistoryDTO = z.infer<typeof CreateHistorySchema>;
export type UpdateHistoryDTO = z.infer<typeof UpdateHistorySchema>;
export type PaginationDTO = z.infer<typeof PaginationSchema>;
