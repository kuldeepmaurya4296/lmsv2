import mongoose from "mongoose";

const userProgressSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    chapterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chapter",
      required: true,
    },
    currentProgress: {
      type: Number,
      default: 0, // Current progress in seconds
    },
    chapterDuration: {
      type: Number,
      required: true, // Duration of the chapter in seconds
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, // Automatically manage createdAt and updatedAt
  }
);

userProgressSchema.index({ userId: 1, chapterId: 1 });
userProgressSchema.index({ isCompleted: 1 });

export default mongoose.models.UserProgress || mongoose.model("UserProgress", userProgressSchema);
