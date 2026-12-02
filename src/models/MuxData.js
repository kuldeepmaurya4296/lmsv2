import mongoose from "mongoose";

const muxDataSchema = new mongoose.Schema({
  assetId:{
    type: String,
    required:true
  },
  playbackId:{
    type:String,
    required:true
  },
  chapterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Chapter",
    required: true,
  },
},
{
  timestamps: true, // Automatically manage createdAt and updatedAt
}
);

muxDataSchema.index({ chapterId: 1, assetId: 1 });
muxDataSchema.index({ playbackId: 1 });

export default mongoose.models.MuxData || mongoose.model("MuxData", muxDataSchema);