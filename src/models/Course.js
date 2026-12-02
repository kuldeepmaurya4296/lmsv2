import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
//   _id: mongoose.Schema.Types.ObjectId,
  title: {
    type: String,
    required: true,
  },
  description: [
    {
      desc: {
        type: String,
        required: true,
      },
      points: [String],
    },
  ],
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  imageUrl: {
    type: String,
    required: true,
  },
  isPublished: {
    type: Boolean,
    default: false,
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true,
  },
  price: {
    beginner: {
      type: Number,
      required: true,
    },
    intermediate: {
      type: Number,
      required: true,
    },
    advanced: {
      type: Number,
      required: true,
    },
  },
  teacherId: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  ],
  liveLectureUrl: {
    type: String,
  },
  livePublished: {
    type: Boolean,
    default: false,
  },
  averageRating: {
    type: Number,
    default: 0,
  },
},
{
  timestamps: true, // Automatically manage createdAt and updatedAt
}
);

courseSchema.index({ userId: 1, category: 1, title: 1 });

export default mongoose.models.Course || mongoose.model("Course", courseSchema);