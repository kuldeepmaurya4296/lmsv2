import mongoose from "mongoose";


const UserSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    unique: true,
  },
  role: {
    type: String,
    required: true,
    enum: ['student', 'teacher', 'admin', 'superadmin'],
  },
  isEnrolledForm: {
    type: Boolean,
    default: false
  },
},
{
  timestamps: true, // Automatically manage createdAt and updatedAt
}
);

UserSchema.index({ role: 1 });

export default mongoose.models.User || mongoose.model("User", UserSchema);