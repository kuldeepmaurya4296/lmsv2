import mongoose from "mongoose";

const chapterSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    desc: {
      type: String,
      required: true,
    },
    points: [String],
  },
  videoUrl: {
    type: String,
    required: true,
  },
  thumbnailUrl: {
    type: String,
    required: true,
  },
  sNo: {
    type: Number,
    required: true,
  },
  isPublished: {
    type: Boolean,
    default: false,
  },
  isFree: {
    type: Boolean,
    default: false,
  },
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true,
  },
  tierType: {
    type: String,
    enum: ["Beginner", "Intermediate", "Advanced"],
    required: true,
  },
  approvedStatus: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending",
  },
  review: {
    type: String,
    required: function() {
      return this.approvedStatus === "Rejected";
    },
  },
  isUpdated: {
    type: Boolean,
    default: false,
  },
},
{
  timestamps: true, // Automatically manage createdAt and updatedAt
}
);

chapterSchema.index({ courseId: 1, title: 1 });

export default mongoose.models.Chapter || mongoose.model("Chapter", chapterSchema);
