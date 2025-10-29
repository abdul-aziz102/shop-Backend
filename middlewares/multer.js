export const addProduct = async (req, res) => {
  try {
    const { name, description, category, subCategory, price, sizes, bestseller } = req.body;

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
      sizes: Array.isArray(sizes) ? sizes : [sizes],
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
