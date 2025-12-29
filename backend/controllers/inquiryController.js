import Inquiry from "../models/Inquiry.js";
import createError from "../utils/createError.js";
import pkg from 'uuid';
const { v4: uuidv4 } = pkg;


/**
 * @desc Create a new inquiry
 * @route POST /api/inquiries
 * @access Private (Requires authentication)
 */
export const createInquiry = async (req, res, next) => {
  try {
    const {
      product_id,
      message,
      quantity,
      supplier_id,
    } = req.body;

    // Generate a unique inquiry ID
    const inquiry_id = uuidv4();

    // Create a new Inquiry instance
    const newInquiry = new Inquiry({
      inquiry_id,
      product_id,
      message,
      quantity,
      supplier_id,
      buyer_id: req.user.userId, // Get buyer ID from authenticated user
    });

    // Save the inquiry to the database
    const savedInquiry = await newInquiry.save();

    res.status(201).json({
      success: true,
      message: "Inquiry created successfully.",
      inquiry: savedInquiry,
    });
  } catch (error) {
    console.error("Error creating inquiry:", error);

    if (error.code === 11000) {
      return next(
        createError(409, "Inquiry with the same inquiry_id already exists.")
      );
    }

    next(createError(500, "Inquiry creation failed. Please try again later."));
  }
};

/**
 * @desc Get all inquiries for a specific supplier
 * @route GET /api/inquiries/supplier/:supplierId
 * @access Private (Supplier only)
 */
export const getInquiriesBySupplier = async (req, res, next) => {
  try {
    const supplier_id = req.user.userId;

    const inquiries = await Inquiry.find({ supplier_id })
      .populate('buyer_id', 'name email')
      .populate('product_id', 'name price');

    if (!inquiries || inquiries.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No inquiries found for this supplier.",
      });
    }

    res.status(200).json({
      success: true,
      inquiries,
    });
  } catch (error) {
    console.error("Error fetching inquiries for supplier:", error);
    next(createError(500, "Failed to fetch inquiries for supplier."));
  }
};

/**
 * @desc Get a single inquiry by ID
 * @route GET /api/inquiries/:id
 * @access Private (Requires authentication)
 */
export const getInquiryById = async (req, res, next) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id)
      .populate("buyer_id", "name email")
      .populate("supplier_id", "name email")
      .populate("product_id", "name price");

    if (!inquiry) {
      return next(createError(404, "Inquiry not found."));
    }

    res.status(200).json({
      success: true,
      inquiry,
    });
  } catch (error) {
    console.error("Error fetching inquiry by ID:", error);
    next(createError(500, "Failed to fetch inquiry."));
  }
};

/**
 * @desc Update an inquiry
 * @route PUT /api/inquiries/:id
 * @access Private (Buyer/Supplier only)
 */
export const updateInquiry = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Find inquiry by ID
    const inquiry = await Inquiry.findById(id);
    if (!inquiry) {
      return next(createError(404, "Inquiry not found."));
    }

    // Check if the user is authorized
    if (
      inquiry.buyer_id.toString() !== req.user.userId &&
      inquiry.supplier_id.toString() !== req.user.userId
    ) {
      return next(createError(403, "Unauthorized to update this inquiry."));
    }

    // Update the inquiry
    const updatedInquiry = await Inquiry.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    res.status(200).json({
      success: true,
      message: "Inquiry updated successfully.",
      inquiry: updatedInquiry,
    });
  } catch (error) {
    console.error("Error updating inquiry:", error);
    next(createError(500, "Failed to update inquiry."));
  }
};

/**
 * @desc Delete an inquiry
 * @route DELETE /api/inquiries/:id
 * @access Private (Buyer/Supplier only)
 */
export const deleteInquiry = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Find inquiry by ID
    const inquiry = await Inquiry.findById(id);
    if (!inquiry) {
      return next(createError(404, "Inquiry not found."));
    }

    // Check if the user is authorized
    if (
      inquiry.buyer_id.toString() !== req.user.userId &&
      inquiry.supplier_id.toString() !== req.user.userId
    ) {
      return next(createError(403, "Unauthorized to delete this inquiry."));
    }

    // Delete the inquiry
    await Inquiry.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Inquiry deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting inquiry:", error);
    next(createError(500, "Failed to delete inquiry."));
  }
};

/**
 * @desc Get all inquiries for the authenticated buyer
 * @route GET /api/inquiries/buyer
 * @access Private (Buyer only)
 */
export const getInquiriesByBuyer = async (req, res, next) => {
  try {
    const buyerId = req.user.userId;

    const inquiries = await Inquiry.find({ buyer_id: buyerId })
      .populate('supplier_id', 'name email')
      .populate('product_id', 'name price');

    if (!inquiries || inquiries.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No inquiries found for this buyer.",
      });
    }

    res.status(200).json({
      success: true,
      inquiries,
    });
  } catch (error) {
    console.error("Error fetching inquiries for buyer:", error);
    next(createError(500, "Failed to fetch inquiries for buyer."));
  }
};
