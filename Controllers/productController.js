import Product from "../models/Productmodel.js";

// ✅ Add Product
export const addProduct = async (req, res) => {
  try {
    // req.body will now have description, name, etc.
    const { name, description, category, subCategory, price, sizes, bestseller } = req.body;

    // Parse sizes if it comes as string
    const parsedSizes = typeof sizes === 'string' ? [sizes] : sizes;

    // Collect images
    const images = [];
    ['image1','image2','image3','image4'].forEach(field => {
      if (req.files[field]) {
        images.push("/uploads/" + req.files[field][0].filename);
      }
    });

    const product = new Product({
      name,
      description,
      category,
      subCategory,
      price,
      sizes: parsedSizes,
      bestseller,
      image: images,
    });

    await product.save();
    res.json({ success: true, product });
  } catch (error) {
    console.error("Add product error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};




// ✅ Get All Products
export const listProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json({ success: true, products });
  } catch (error) {
    console.error("List products error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Remove Product
export const removeProduct = async (req, res) => {
  try {
    const { id } = req.body;
    await Product.findByIdAndDelete(id);
    res.json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    console.error("Delete product error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
