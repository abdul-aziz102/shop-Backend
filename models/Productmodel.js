import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    subCategory: { type: String, required: true },
    price: { type: Number, required: true },
    sizes: [{ type: String }],
    bestseller: { type: Boolean, default: false },
    image: [{ type: String }], // Array of image paths
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);
export default Product;
