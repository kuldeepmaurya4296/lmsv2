import mongoose from "mongoose";

const liveSchema = new mongoose.Schema({
 
  liveUrl: {
    type: String,
    required: true,
  },
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true,
  },
  schedule: {
    type: Date,
    required: true,
  },
  isPublished: {
    type: Boolean,
    default: false,
  },
  tier: {
    type: String,
    enum: ["Beginner", "Intermediate", "Advanced"],
    required: true,
  },
},
{
  timestamps: true, // Automatically manage createdAt and updatedAt
}
);

liveSchema.index({ courseId: 1, schedule: 1 });
liveSchema.index({ tier: 1 });
liveSchema.index({ isPublished: 1 });

export default mongoose.models.Live || mongoose.model("Live", liveSchema);