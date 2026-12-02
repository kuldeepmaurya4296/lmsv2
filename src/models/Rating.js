import mongoose from "mongoose";

const ratingSchema = new mongoose.Schema({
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
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
}, {
  timestamps: true, // Automatically manage createdAt and updatedAt
});

ratingSchema.index({ userId: 1, courseId: 1 });

export default mongoose.models.Rating || mongoose.model("Rating", ratingSchema);
