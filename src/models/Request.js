import mongoose from "mongoose";

const requestSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true,
  },
  type: {
    type: String,
    enum: ["Chapter", "Assignment","Course","BulkUpdate"],
    required: true,
  },
  status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending",
  },
  changes: {
    type: mongoose.Schema.Types.Mixed,
    required: true,
  },
  review: {
    type: String,
  },
  chapterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Chapter",
    required: function() { return this.type === "Chapter"; },
  },
  assignmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Assignment",
    required: function() { return this.type === "Assignment"; },
  },
}, {
  timestamps: true,
});

requestSchema.index({ userId: 1, courseId: 1, type: 1, status: 1 });

export default mongoose.models.Request || mongoose.model("Request", requestSchema);
