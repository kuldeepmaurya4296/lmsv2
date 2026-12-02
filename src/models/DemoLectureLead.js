import mongoose from "mongoose";

const demoLectureLeadSchema = new mongoose.Schema({
  
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    validate: {
      validator: function(v) {
        return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(v);
      },
      message: props => `${props.value} is not a valid email address!`
    }
  },
  phoneNo: {
    type: String,
    required: true,
  },
  demoId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "DemoLecture",
    required: true,
  },
},
{
  timestamps: true, // Automatically manage createdAt and updatedAt
}
);

export default mongoose.models.DemoLectureLead || mongoose.model("DemoLectureLead", demoLectureLeadSchema);