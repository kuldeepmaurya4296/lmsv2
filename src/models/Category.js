import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
//   _id: mongoose.Schema.Types.ObjectId,
  title: {
    type: String,
    required: true,
    unique: true,
  },
},
{
  timestamps: true, // Automatically manage createdAt and updatedAt
}
);

export default mongoose.models.Category || mongoose.model("Category", categorySchema);