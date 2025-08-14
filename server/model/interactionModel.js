import mongoose from "mongoose";

const interactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  type: {
    type: String,
    enum: ["click_left", "click_right", "double_click", "keystroke"],
    required: true,
  },
  timestamp: { type: Date, required: true, default: Date.now },
  details: { type: String },
  sessionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Session",
    required: true,
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Interaction", interactionSchema);
