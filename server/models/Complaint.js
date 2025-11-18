import mongoose from "mongoose";

const ComplaintSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: String,
  location: String,
  images: [String],
  status: { type: String, enum: ["filed", "in_progress", "resolved", "closed"], default: "filed" },
  citizen: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  assignedToStation: String,
  policeNotes: [{ text: String, author: String, createdAt: Date }],
  emergency: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Complaint", ComplaintSchema);
