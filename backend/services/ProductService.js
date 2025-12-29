import Product from "../models/Product";
import mongoose from "mongoose";

export class ProductService {
  // Create a new product
  async createProduct(req, res) {
    try {
      const productData = {
        ...req.body,
        supplier: req.user?._id, // Assuming you have user data in request from auth middleware
      };

      const product = await Product.create(productData);

      // Populate supplier information after creation
      const populatedProduct = await Product.findById(product._id)
        .populate("supplier", "name email company_name profile_image")
        .exec();

      return res.status(201).json({
        success: true,
        data: populatedProduct,
        message: "Product created successfully",
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message || "Failed to create product",
      });
    }
  }

  // Get all products with optional filters
  async getProducts(req, res) {
    try {
      const {
        page = 1,
        limit = 10,
        category,
        status,
        is_featured,
        search,
        sort = "created_at",
        order = "desc",
      } = req.query;

      // Build filter object
      const filter = {};
      if (category) filter.category = category;
      if (status) filter.status = status;
      if (is_featured) filter.is_featured = is_featured === "true";
      if (search) {
        filter.$or = [
          { name: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },
        ];
      }

      // Calculate skip for pagination
      const skip = (Number(page) - 1) * Number(limit);

      // Build sort object
      const sortObj = {};
      sortObj[sort] = order === "desc" ? -1 : 1;

      const products = await Product.find(filter)
        .populate("supplier", "name email company_name profile_image")
        .sort(sortObj)
        .skip(skip)
        .limit(Number(limit))
        .exec();

      const total = await Product.countDocuments(filter);

      return res.status(200).json({
        success: true,
        data: products,
        pagination: {
          current_page: Number(page),
          total_pages: Math.ceil(total / Number(limit)),
          total_items: total,
          items_per_page: Number(limit),
        },
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message || "Failed to fetch products",
      });
    }
  }

  // Get single product by ID
  async getProductById(req, res) {
    try {
      const { id } = req.params;

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid product ID",
        });
      }

      const product = await Product.findById(id)
        .populate("supplier", "name email company_name profile_image")
        .exec();

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }

      return res.status(200).json({
        success: true,
        data: product,
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message || "Failed to fetch product",
      });
    }
  }

  // Update product
  async updateProduct(req, res) {
    try {
      const { id } = req.params;

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid product ID",
        });
      }

      // Find product and check if user is the supplier
      const existingProduct = await Product.findById(id);
      if (!existingProduct) {
        return res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }

      // Check if the user is the supplier of the product
      if (existingProduct.supplier.toString() !== req.user?._id.toString()) {
        return res.status(403).json({
          success: false,
          message: "Unauthorized to update this product",
        });
      }

      const updatedProduct = await Product.findByIdAndUpdate(
        id,
        { ...req.body, updated_at: Date.now() },
        { new: true }
      ).populate("supplier", "name email company_name profile_image");

      return res.status(200).json({
        success: true,
        data: updatedProduct,
        message: "Product updated successfully",
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message || "Failed to update product",
      });
    }
  }

  // Delete product
  async deleteProduct(req, res) {
    try {
      const { id } = req.params;

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid product ID",
        });
      }

      // Find product and check if user is the supplier
      const existingProduct = await Product.findById(id);
      if (!existingProduct) {
        return res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }

      // Check if the user is the supplier of the product
      if (existingProduct.supplier.toString() !== req.user?._id.toString()) {
        return res.status(403).json({
          success: false,
          message: "Unauthorized to delete this product",
        });
      }

      await Product.findByIdAndDelete(id);

      return res.status(200).json({
        success: true,
        message: "Product deleted successfully",
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message || "Failed to delete product",
      });
    }
  }

  // Get products by supplier
  async getSupplierProducts(req, res) {
    try {
      const { supplier_id } = req.params;
      const {
        page = 1,
        limit = 10,
        status,
        sort = "created_at",
        order = "desc",
      } = req.query;

      if (!mongoose.Types.ObjectId.isValid(supplier_id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid supplier ID",
        });
      }

      const filter = { supplier: supplier_id };
      if (status) filter.status = status;

      const skip = (Number(page) - 1) * Number(limit);
      const sortObj = {};
      sortObj[sort] = order === "desc" ? -1 : 1;

      const products = await Product.find(filter)
        .populate("supplier", "name email company_name profile_image")
        .sort(sortObj)
        .skip(skip)
        .limit(Number(limit))
        .exec();

      const total = await Product.countDocuments(filter);

      return res.status(200).json({
        success: true,
        data: products,
        pagination: {
          current_page: Number(page),
          total_pages: Math.ceil(total / Number(limit)),
          total_items: total,
          items_per_page: Number(limit),
        },
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message || "Failed to fetch supplier products",
      });
    }
  }
}
