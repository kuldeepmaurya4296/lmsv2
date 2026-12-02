import mongoose from "mongoose";

const discountCouponSchema = new mongoose.Schema({
  
  title: {
    type: String,
    required: true,
  },
  code: {
    type: String,
    required: true,
    unique: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  discountPercentage: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
  },
},
{
  timestamps: true, // Automatically manage createdAt and updatedAt
}
);

export default mongoose.models.DiscountCoupon || mongoose.model("DiscountCoupon", discountCouponSchema);