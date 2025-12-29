import Order from "../models/Order.js";
import createError from "../utils/createError.js";
import pkg from 'uuid';
const { v4: uuidv4 } = pkg;

/**
 * @desc Create a new order
 * @route POST /api/orders
 * @access Private (Requires authentication)
 */
export const createOrder = async (req, res, next) => {
  try {
    const { supplier_id, order_details, total_price } = req.body;

    // Create a new Order instance
    const newOrder = new Order({
      order_id: uuidv4(),
      buyer_id: req.user.userId, // Assuming `buyer_id` comes from authenticated user
      supplier_id,
      order_details,
      total_price,
      status: 'pending', // Default status is 'pending'
    });

    // Save the order to the database
    const savedOrder = await newOrder.save();

    res.status(201).json({
      success: true,
      message: "Order created successfully.",
      order: savedOrder,
    });
  } catch (error) {
    console.error("Error creating order:", error);
    next(createError(500, "Order creation failed. Please try again later."));
  }
};

/**
 * @desc Get all orders
 * @route GET /api/orders
 * @access Public
 */
export const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate("buyer_id", "name email")
      .populate("supplier_id", "name email");

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    console.error("Error fetching orders:", error);
    next(createError(500, "Failed to fetch orders."));
  }
};

/**
 * @desc Get a single order by ID
 * @route GET /api/orders/:id
 * @access Public
 */
export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findOne({ order_id: req.params.id })
      .populate("buyer_id", "name email")
      .populate("supplier_id", "name email");

    if (!order) {
      return next(createError(404, "Order not found."));
    }

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    console.error("Error fetching order by ID:", error);
    next(createError(500, "Failed to fetch order."));
  }
};

/**
 * @desc Update an order
 * @route PUT /api/orders/:id
 * @access Private (Buyer/Supplier only)
 */
export const updateOrder = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Find order by ID
    const order = await Order.findOne({ order_id: id });
    if (!order) {
      return next(createError(404, "Order not found."));
    }

    // Check ownership: Only buyer or supplier can update the order status
    if (order.buyer_id.toString() !== req.user.userId && order.supplier_id.toString() !== req.user.userId) {
      return next(createError(403, "Unauthorized to update this order."));
    }

    // Update the order status
    order.status = status;
    order.updated_at = Date.now();

    const updatedOrder = await order.save();

    res.status(200).json({
      success: true,
      message: "Order updated successfully.",
      order: updatedOrder,
    });
  } catch (error) {
    console.error("Error updating order:", error);
    next(createError(500, "Failed to update order."));
  }
};

/**
 * @desc Delete an order
 * @route DELETE /api/orders/:id
 * @access Private (Buyer/Supplier only)
 */
export const deleteOrder = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Find order by ID
    const order = await Order.findOne({ order_id: id });
    if (!order) {
      return next(createError(404, "Order not found."));
    }

    // Check ownership: Only buyer or supplier can delete the order
    if (order.buyer_id.toString() !== req.user.userId && order.supplier_id.toString() !== req.user.userId) {
      return next(createError(403, "Unauthorized to delete this order."));
    }

    // Delete the order
    await order.remove();

    res.status(200).json({
      success: true,
      message: "Order deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting order:", error);
    next(createError(500, "Failed to delete order."));
  }
};
