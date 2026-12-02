import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema({
  url: {
    type: String,
    required: true,
  },
  chapterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Chapter",
    required: true,
  },
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true,
  },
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
  sNo: {
    type: Number,
    required: true,
  },
  isPublished: {
    type: Boolean,
    default: false,
  },
  approvedStatus: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending",
  },
  tierType: {
    type: String,
    enum: ["Beginner", "Intermediate", "Advanced"],
    required: true,
  },
  review: {
    type: String,
    required: function () {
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

assignmentSchema.index({ courseId: 1, chapterId: 1, sNo: 1 });

export default mongoose.models.Assignment || mongoose.model("Assignment", assignmentSchema);