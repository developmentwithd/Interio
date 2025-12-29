import express from "express";
import {
  createPromotion,
  deletePromotion,
  getAllPromotions,
  getPromotionById,
  getPromotionsBySupplier,
  updatePromotion,
} from "../controllers/promotionController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", createPromotion);

router.get("/all", verifyToken, getAllPromotions);

router.get("/", verifyToken, getPromotionsBySupplier);

router.get("/:id", getPromotionById);

router.put("/:id", updatePromotion);

router.delete("/:id", deletePromotion);

export default router;
