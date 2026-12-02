import mongoose from "mongoose";

const demoLectureSchema = new mongoose.Schema({
  liveUrl: {
    type: String,
    required: true,
  },
  scheduler: {
    type: Date,
    required: true,
  },
  notification: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
},
{
  timestamps: true, // Automatically manage createdAt and updatedAt
}
);

demoLectureSchema.index({ scheduler: 1, liveUrl: 1 });

export default mongoose.models.DemoLecture || mongoose.model("DemoLecture", demoLectureSchema);