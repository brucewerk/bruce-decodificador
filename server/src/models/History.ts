import mongoose from "mongoose";

const HistorySchema = new mongoose.Schema(
  {
    dialect: String,
    mode: String,
    input: String,
    output: String,
    favorite: Boolean,
  },
  { timestamps: true },
);

export default mongoose.model("History", HistorySchema);
