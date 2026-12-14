import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    transactionId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    userName: {
      type: String,
      required: true,
      trim: true,
    },
    userEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    type: {
      type: String,
      enum: ["Subscription", "Upgrade", "Renewal", "Refund"],
      default: "Subscription",
    },
    description: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    currency: {
      type: String,
      default: "USD",
    },
    paymentMethod: {
      type: String,
      enum: ["Card", "UPI", "NetBanking"],
      required: true,
    },
    status: {
      type: String,
      enum: ["Successful", "Pending", "Failed", "Refunded"],
      default: "Successful",
    },
    orderRef: {
      type: String,
      required: true,
    },
    metadata: {
      planId: String,
      planName: String,
      billingCycle: String,
      promoCode: String,
      discountAmount: Number,
      tax: Number,
      paymentDetail: String,
      emailSent: Boolean,
    },
  },
  { timestamps: true }
);

transactionSchema.index({ createdAt: -1 });
transactionSchema.index({ status: 1, type: 1 });

const Transaction = mongoose.model("Transaction", transactionSchema);
export default Transaction;
