import express from "express";
import cors from "cors";
import "dotenv/config";
import createdb from "./db.js";
import userRouter from "./Routes/userRouter.js";
import productRouter from "./Routes/productRouter.js";
import orderRouter from "./Routes/orderRouter.js";
import path from "path";
import { fileURLToPath } from "url";

// __dirname ka setup (ESM ke liye)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;

// connect db
createdb();

app.use(express.json());
app.use(cors());

// ✅ Serve static uploads correctly
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// routes
app.use("/api/users", userRouter);
app.use("/api/products", productRouter);

app.use("/api/orders", orderRouter);


app.get("/", (req, res) => {
  res.send("hello");
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
