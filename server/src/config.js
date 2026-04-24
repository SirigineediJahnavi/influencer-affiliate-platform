import dotenv from "dotenv";

dotenv.config();

export const config = {
  port: Number(process.env.PORT || 5000),
  mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/influencer_affiliate",
  jwtSecret: process.env.JWT_SECRET || "dev_secret_change_me",
  aiServiceUrl: process.env.AI_SERVICE_URL || "http://127.0.0.1:8000",
  clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
  commissionPercent: Number(process.env.COMMISSION_PERCENT || 10)
};
