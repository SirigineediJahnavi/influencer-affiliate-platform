import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    influencerId: { type: mongoose.Schema.Types.ObjectId, ref: "InfluencerProfile", required: true },
    saleId: { type: mongoose.Schema.Types.ObjectId, ref: "Sale", required: true, unique: true },
    payout: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "approved", "paid"],
      default: "pending"
    },
    paidAt: { type: Date }
  },
  { timestamps: true }
);

export default mongoose.model("Payment", paymentSchema);
