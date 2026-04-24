import InfluencerProfile from "../models/InfluencerProfile.js";
import User from "../models/User.js";
import Sale from "../models/Sale.js";

export async function createInfluencerProfile(req, res, next) {
  try {
    const { userId, referralCode, payoutEmail } = req.body;

    const user = await User.findById(userId);
    if (!user || user.role !== "influencer") {
      return res.status(400).json({ message: "Valid influencer userId is required" });
    }

    const profile = await InfluencerProfile.create({
      userId,
      referralCode,
      payoutEmail
    });

    res.status(201).json(profile);
  } catch (error) {
    next(error);
  }
}

export async function myProfile(req, res, next) {
  try {
    const profile = await InfluencerProfile.findOne({ userId: req.user._id });
    res.json(profile);
  } catch (error) {
    next(error);
  }
}

export async function topInfluencers(req, res, next) {
  try {
    const top = await Sale.aggregate([
      {
        $group: {
          _id: "$referralCode",
          revenue: { $sum: "$amount" },
          conversions: { $sum: 1 }
        }
      },
      { $sort: { revenue: -1 } },
      { $limit: 10 }
    ]);

    res.json(top);
  } catch (error) {
    next(error);
  }
}
