import { Router } from "express";
import { captureClick, convertSale } from "../controllers/trackingController.js";

const router = Router();

router.post("/click", captureClick);
router.post("/convert", convertSale);

export default router;
