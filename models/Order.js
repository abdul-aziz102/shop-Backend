import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "products" },
  name: String,
  price: Number,
  quantity: Number,
  image: [String],
  size: String,
});

const orderSchema = new mongoose.Schema(
  {
    items: { type: [orderItemSchema], required: true },
    customer: {
      name: String,
      email: String,
      address: String,
      phone: String,
    },
    total: { type: Number, required: true },
    paymentMethod: { type: String, default: "creditCard" },
    status: {
      type: String,
      default: "pending", // pending, processing, shipped, delivered, cancelled
    },
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);
export default Order;
