// models/Purchase.js
import mongoose from "mongoose";

const purchaseSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
  },
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true,
  },
  tierType: {
    type: String,
    enum: ["Beginner", "Intermediate", "Advanced"],
    required: true,
  },
  amountReceived: {
    type: String,
    required: true,
  },
  txnToken: {
    type: String,
    required: true,
  },
  couponId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "DiscountCoupon",
  },
}, {
  timestamps: true,
  discriminatorKey: 'kind'
});

purchaseSchema.index({ userId: 1, courseId: 1, txnToken: 1 });

const Purchase = mongoose.models.Purchase || mongoose.model("Purchase", purchaseSchema);

export { Purchase };