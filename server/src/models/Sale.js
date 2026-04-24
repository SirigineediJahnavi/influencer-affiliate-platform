import mongoose from "mongoose";

const saleSchema = new mongoose.Schema(
  {
    influencerId: { type: mongoose.Schema.Types.ObjectId, ref: "InfluencerProfile", required: true },
    referralCode: { type: String, required: true },
    orderId: { type: String, required: true, unique: true },
    amount: { type: Number, required: true, min: 0 },
    commissionPercent: { type: Number, required: true },
    commissionAmount: { type: Number, required: true },
    clickId: { type: mongoose.Schema.Types.ObjectId, ref: "Click" }
  },
  { timestamps: true }
);

export default mongoose.model("Sale", saleSchema);
