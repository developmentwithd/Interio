import Product from "../models/Products.js";
import Promotion from "../models/Promotion.js";

export const createPromotion = async (req, res) => {
  try {
    const { service_ids, user_id, ...promotionData } = req.body;

    // Validate that the user_id is provided
    if (!user_id) {
      return res.status(400).json({ message: "User ID is required" });
    }

    // Validate product IDs if provided
    if (service_ids && service_ids.length) {
      const products = await Product.find({
        _id: { $in: service_ids },
      });
      if (products.length !== service_ids.length) {
        return res.status(400).json({ message: "Invalid product IDs" });
      }
    }

    const promotion = new Promotion({
      ...promotionData,
      service_ids,
      user_id, // Attach the user_id to the promotion
    });

    await promotion.save();
    res.status(201).json(promotion);
  } catch (error) {
    res.status(500).json({ message: "Error creating promotion", error });
  }
};
export const getPromotionsBySupplier = async (req, res) => {
  try {
    const userId = req.user?.userId; // Ensure you're accessing req.user correctly

    // Validate userId
    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    // Fetch all promotions created by the specific user
    const promotions = await Promotion.find({ user_id: userId });
    res.json({
      promotions,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching supplier's promotions", error });
  }
};

export const getAllPromotions = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const promotions = await Promotion.find()
      .populate("service_ids")
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit));

    const total = await Promotion.countDocuments();

    res.json({
      promotions,
      totalPages: Math.ceil(total / Number(limit)),
      currentPage: Number(page),
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching promotions", error });
  }
};

export const getPromotionById = async (req, res) => {
  try {
    const promotion = await Promotion.findById(req.params.id).populate(
      "service_ids"
    );
    if (!promotion) {
      return res.status(404).json({ message: "Promotion not found" });
    }
    res.json(promotion);
  } catch (error) {
    res.status(500).json({ message: "Error fetching promotion", error });
  }
};

export const updatePromotion = async (req, res) => {
  try {
    const { service_ids, ...updateData } = req.body;

    // Validate product IDs if provided
    if (service_ids && service_ids.length) {
      const products = await Product.find({
        _id: { $in: service_ids },
      });
      if (products.length !== service_ids.length) {
        return res.status(400).json({ message: "Invalid product IDs" });
      }
    }

    const promotion = await Promotion.findByIdAndUpdate(
      req.params.id,
      { ...updateData, service_ids },
      { new: true, runValidators: true }
    );

    if (!promotion) {
      return res.status(404).json({ message: "Promotion not found" });
    }

    res.json(promotion);
  } catch (error) {
    res.status(500).json({ message: "Error updating promotion", error });
  }
};

export const deletePromotion = async (req, res) => {
  try {
    const promotion = await Promotion.findByIdAndDelete(req.params.id);
    if (!promotion) {
      return res.status(404).json({ message: "Promotion not found" });
    }
    res.json({ message: "Promotion deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting promotion", error });
  }
};
