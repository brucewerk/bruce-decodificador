import { Schema, model, InferSchemaType } from "mongoose";

const HistorySchema = new Schema(
  {
    dialect: {
      type: String,
      required: true,
      enum: ["vog", "num"],
    },

    mode: {
      type: String,
      required: true,
      enum: ["encode", "decode"],
    },

    input: {
      type: String,
      required: true,
      trim: true,
    },

    output: {
      type: String,
      required: true,
      trim: true,
    },

    favorite: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

export type HistoryDocument = InferSchemaType<typeof HistorySchema>;

export default model("History", HistorySchema);
