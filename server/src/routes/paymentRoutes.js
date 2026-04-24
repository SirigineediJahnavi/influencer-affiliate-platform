import { Router } from "express";
import { getPayments, updatePaymentStatus } from "../controllers/paymentController.js";
import { allowRoles, requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", requireAuth, allowRoles("admin", "finance", "influencer"), getPayments);
router.patch("/:id/status", requireAuth, allowRoles("admin", "finance"), updatePaymentStatus);

export default router;
