import mongoose from "mongoose";

const screenshotSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  timestamp: { type: Date, required: true },
  filePath: { type: String, required: true },
  sessionId: { type: mongoose.Schema.Types.ObjectId, ref: "Session", required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Screenshot", screenshotSchema);
