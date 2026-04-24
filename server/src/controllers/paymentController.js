import Payment from "../models/Payment.js";
import InfluencerProfile from "../models/InfluencerProfile.js";

export async function getPayments(req, res, next) {
  try {
    if (req.user.role === "influencer") {
      const profile = await InfluencerProfile.findOne({ userId: req.user._id });
      const payments = await Payment.find({ influencerId: profile?._id })
        .populate("saleId")
        .sort({ createdAt: -1 });
      return res.json(payments);
    }

    const payments = await Payment.find()
      .populate("saleId")
      .populate("influencerId")
      .sort({ createdAt: -1 });

    res.json(payments);
  } catch (error) {
    next(error);
  }
}

export async function updatePaymentStatus(req, res, next) {
  try {
    const { status } = req.body;
    const valid = ["pending", "approved", "paid"];

    if (!valid.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const update = { status };
    if (status === "paid") {
      update.paidAt = new Date();
    }

    const payment = await Payment.findByIdAndUpdate(req.params.id, update, { new: true }).populate("saleId");
    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    res.json(payment);
  } catch (error) {
    next(error);
  }
}
