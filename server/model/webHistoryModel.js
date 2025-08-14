import mongoose from "mongoose";

const webHistorySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  url: { type: String, required: true },
  title: { type: String, required: true },
  timestamp: { type: Date, required: true },
  sessionId: { type: mongoose.Schema.Types.ObjectId, ref: "Session", required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("WebHistory", webHistorySchema);
