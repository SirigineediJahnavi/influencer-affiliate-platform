import Click from "../models/Click.js";
import Sale from "../models/Sale.js";
import Payment from "../models/Payment.js";
import InfluencerProfile from "../models/InfluencerProfile.js";
import { calculateCommission } from "../utils/commission.js";

export async function captureClick(req, res, next) {
  try {
    const { referralCode, productId } = req.body;
    if (!referralCode) {
      return res.status(400).json({ message: "referralCode is required" });
    }

    const profile = await InfluencerProfile.findOne({ referralCode, active: true });
    if (!profile) {
      return res.status(404).json({ message: "Invalid referral code" });
    }

    const click = await Click.create({
      influencerId: profile._id,
      referralCode,
      productId,
      ipAddress: req.ip,
      userAgent: req.headers["user-agent"]
    });

    res.status(201).json({ clickId: click._id, message: "Click tracked" });
  } catch (error) {
    next(error);
  }
}

export async function convertSale(req, res, next) {
  try {
    const { referralCode, orderId, amount, clickId } = req.body;

    if (!referralCode || !orderId || !amount) {
      return res.status(400).json({ message: "referralCode, orderId and amount are required" });
    }

    const profile = await InfluencerProfile.findOne({ referralCode, active: true });
    if (!profile) {
      return res.status(404).json({ message: "Invalid referral code" });
    }

    const { percent, commissionAmount } = calculateCommission(Number(amount));

    const sale = await Sale.create({
      influencerId: profile._id,
      referralCode,
      orderId,
      amount: Number(amount),
      commissionPercent: percent,
      commissionAmount,
      clickId
    });

    await Payment.create({
      influencerId: profile._id,
      saleId: sale._id,
      payout: commissionAmount,
      status: "pending"
    });

    if (clickId) {
      await Click.findByIdAndUpdate(clickId, { converted: true });
    }

    res.status(201).json({ sale, message: "Conversion tracked" });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "orderId already exists" });
    }

    next(error);
  }
}
