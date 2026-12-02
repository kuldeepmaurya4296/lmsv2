import mongoose from "mongoose";
import { Purchase } from "./Purchase";

const purchaseBulkWriteSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
  tierType: {
    type: String,
    enum: ["Beginner", "Intermediate", "Advanced"],
    required: true,
  },
  amountReceived: { type: String },
  txnToken: { type: String },
  couponId: { type: mongoose.Schema.Types.ObjectId, ref: "DiscountCoupon" }
}, { discriminatorKey: 'kind' });

purchaseBulkWriteSchema.index({ userId: 1, courseId: 1 });
purchaseBulkWriteSchema.index({ tierType: 1 });

// Ensure the discriminator only gets created if it doesn't already exist
const PurchaseBulkWrite = Purchase.discriminators?.PurchaseBulkWrite 
  || Purchase.discriminator('PurchaseBulkWrite', purchaseBulkWriteSchema);

export default PurchaseBulkWrite;
