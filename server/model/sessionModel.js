import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date },
  activeTime: { type: Number, default: 0 }, // en secondes ou millisecondes à définir
  status: { type: String, enum: ["active", "paused", "stopped"], required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Session", sessionSchema);
