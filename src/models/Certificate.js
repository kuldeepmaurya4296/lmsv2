import mongoose from "mongoose";

const certificateSchema = new mongoose.Schema({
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
      tierType: {
        type: String,
        required: true,
      },isCourseCompleted: {
        type: Boolean,
        default: false,
      },
      completionPercentage:{
        type: Number,
        default: 0,
      },
      durationLeft:{
        type: Number,
        default: 0,
      },
      completedOn:{
        type:Date,
        required:true
      }
},
  {
    timestamps: true, // Automatically manage createdAt and updatedAt
  }
);

export default mongoose.models.Certificate || mongoose.model("Certificate", certificateSchema);