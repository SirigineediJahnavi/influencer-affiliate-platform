import mongoose from "mongoose";

const clickSchema = new mongoose.Schema(
  {
    influencerId: { type: mongoose.Schema.Types.ObjectId, ref: "InfluencerProfile", required: true },
    referralCode: { type: String, required: true },
    productId: { type: String },
    ipAddress: { type: String },
    userAgent: { type: String },
    converted: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model("Click", clickSchema);
