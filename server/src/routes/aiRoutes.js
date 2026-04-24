import { Router } from "express";
import { fraudAlerts, insights, predictSales } from "../controllers/aiController.js";
import { allowRoles, requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/predict", requireAuth, allowRoles("admin", "finance"), predictSales);
router.get("/insights", requireAuth, allowRoles("admin", "finance"), insights);
router.get("/fraud", requireAuth, allowRoles("admin", "finance"), fraudAlerts);

export default router;
