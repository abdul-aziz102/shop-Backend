import Order from "../models/Order.js";

// ✅ Public: create order
export const createOrder = async (req, res) => {
  try {
    const { items, customer, paymentMethod } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: "Cart is empty" });
    }
    if (!customer || !customer.name || !customer.email || !customer.address || !customer.phone) {
      return res.status(400).json({ success: false, message: "Missing customer details" });
    }

    const total = items.reduce(
      (acc, it) => acc + (Number(it.price || 0) * Number(it.quantity || 1)),
      0
    );

    const order = new Order({
      items,
      customer,
      total,
      paymentMethod: paymentMethod || "creditCard",
      status: "pending",
    });

    await order.save();

    return res.status(201).json({ success: true, order });
  } catch (error) {
    console.error("createOrder error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Admin: list all orders
export const listOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    return res.json({ success: true, orders });
  } catch (error) {
    console.error("listOrders error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Admin: update order status
export const updateOrderStatus = async (req, res) => {
  try {
    const { id, status } = req.body;
    if (!id || !status) {
      return res.status(400).json({ success: false, message: "Missing id or status" });
    }

    const order = await Order.findByIdAndUpdate(id, { status }, { new: true });
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    return res.json({ success: true, order });
  } catch (error) {
    console.error("updateOrderStatus error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};
