import { config } from "../config.js";

export function calculateCommission(amount) {
  const percent = config.commissionPercent;
  const commissionAmount = Number(((amount * percent) / 100).toFixed(2));
  return { percent, commissionAmount };
}
