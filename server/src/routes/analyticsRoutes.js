import { Router } from "express";
import { exportCsv, exportPdf, overview } from "../controllers/analyticsController.js";
import { allowRoles, requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/overview", requireAuth, allowRoles("admin", "finance", "influencer"), overview);
router.get("/export/csv", requireAuth, allowRoles("admin", "finance"), exportCsv);
router.get("/export/pdf", requireAuth, allowRoles("admin", "finance"), exportPdf);

export default router;
