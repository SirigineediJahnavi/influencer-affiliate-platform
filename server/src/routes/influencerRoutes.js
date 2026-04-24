import { Router } from "express";
import { createInfluencerProfile, myProfile, topInfluencers } from "../controllers/influencerController.js";
import { allowRoles, requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/me", requireAuth, allowRoles("influencer"), myProfile);
router.get("/top", requireAuth, allowRoles("admin", "finance"), topInfluencers);
router.post("/", requireAuth, allowRoles("admin"), createInfluencerProfile);

export default router;
