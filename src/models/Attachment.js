import mongoose from "mongoose";

const attachmentSchema = new mongoose.Schema({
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
  assignmentThumbnail: { // New field for assignment thumbnail
    type: String,
    required: false,
  },
},
{
  timestamps: true, // Automatically manage createdAt and updatedAt
}
);

attachmentSchema.index({ courseId: 1, chapterId: 1 });

export default mongoose.models.Attachment || mongoose.model("Attachment", attachmentSchema);