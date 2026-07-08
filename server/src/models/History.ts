import { Schema, model, InferSchemaType } from "mongoose";

const HistorySchema = new Schema(
  {
    title: {
      type: String,
      default: "",
      trim: true,
    },

    dialect: {
      type: String,
      required: true,
      enum: ["vog", "num", "base64", "rot13", "morse"],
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

    tags: {
      type: [String],
      default: [],
    },

    favorite: {
      type: Boolean,
      default: false,
    },

    pinned: {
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
