import Sale from "../models/Sale.js";
import Click from "../models/Click.js";
import Payment from "../models/Payment.js";
import InfluencerProfile from "../models/InfluencerProfile.js";
import { toCsv, toPdfBuffer } from "../utils/exports.js";

function dateRange(from, to) {
  const filter = {};
  if (from || to) {
    filter.createdAt = {};
    if (from) filter.createdAt.$gte = new Date(from);
    if (to) filter.createdAt.$lte = new Date(to);
  }
  return filter;
}

export async function overview(req, res, next) {
  try {
    const { from, to } = req.query;
    const filter = dateRange(from, to);

    if (req.user.role === "influencer") {
      const profile = await InfluencerProfile.findOne({ userId: req.user._id });
      filter.influencerId = profile?._id || null;
    }

    const [salesOverTime, topInfluencers, saleStats, clickCount, paymentStats] = await Promise.all([
      Sale.aggregate([
        { $match: filter },
        {
          $group: {
            _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
            revenue: { $sum: "$amount" },
            conversions: { $sum: 1 }
          }
        },
        { $sort: { _id: 1 } }
      ]),
      Sale.aggregate([
        { $match: filter },
        {
          $group: {
            _id: "$referralCode",
            revenue: { $sum: "$amount" },
            conversions: { $sum: 1 }
          }
        },
        { $sort: { revenue: -1 } },
        { $limit: 8 }
      ]),
      Sale.aggregate([
        { $match: filter },
        {
          $group: {
            _id: null,
            totalRevenue: { $sum: "$amount" },
            totalConversions: { $sum: 1 }
          }
        }
      ]),
      Click.countDocuments(filter),
      Payment.aggregate([
        {
          $group: {
            _id: "$status",
            value: { $sum: "$payout" }
          }
        }
      ])
    ]);

    const totalRevenue = saleStats[0]?.totalRevenue || 0;
    const totalConversions = saleStats[0]?.totalConversions || 0;
    const conversionRate = clickCount ? Number(((totalConversions / clickCount) * 100).toFixed(2)) : 0;

    res.json({
      totals: {
        totalRevenue,
        totalConversions,
        totalClicks: clickCount,
        conversionRate
      },
      salesOverTime,
      topInfluencers,
      revenueSplit: paymentStats
    });
  } catch (error) {
    next(error);
  }
}

export async function exportCsv(req, res, next) {
  try {
    const payments = await Payment.find().populate("saleId").populate("influencerId").sort({ createdAt: -1 });
    const rows = payments.map((p) => ({
      paymentId: p._id.toString(),
      referralCode: p.influencerId?.referralCode,
      status: p.status,
      payout: p.payout,
      orderId: p.saleId?.orderId,
      saleAmount: p.saleId?.amount,
      commissionPercent: p.saleId?.commissionPercent,
      commissionAmount: p.saleId?.commissionAmount,
      createdAt: p.createdAt.toISOString(),
      paidAt: p.paidAt ? p.paidAt.toISOString() : ""
    }));

    const csv = toCsv(rows);
    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", "attachment; filename=payments-report.csv");
    res.send(csv);
  } catch (error) {
    next(error);
  }
}

export async function exportPdf(req, res, next) {
  try {
    const payments = await Payment.find().populate("saleId").populate("influencerId").sort({ createdAt: -1 });
    const rows = payments.map((p) => ({
      orderId: p.saleId?.orderId,
      referralCode: p.influencerId?.referralCode,
      saleAmount: p.saleId?.amount,
      commissionPercent: p.saleId?.commissionPercent,
      commissionAmount: p.saleId?.commissionAmount,
      payout: p.payout,
      status: p.status
    }));
    const buffer = await toPdfBuffer("Payment Report", rows);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=payments-report.pdf");
    res.send(buffer);
  } catch (error) {
    next(error);
  }
}
