import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  assignmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Assignment",
    required: true,
  },
  status: {
    type: Boolean,
    default: false,
  },
  url: {
    type: String,
    required: true,
  },
  score: {
    type: Number,
    min: 0,
    max: 100,
  },
},
{
  timestamps: true, // Automatically manage createdAt and updatedAt
}
);

submissionSchema.index({ userId: 1, assignmentId: 1 });
submissionSchema.index({ status: 1 });

export default mongoose.models.Submission || mongoose.model("Submission", submissionSchema);