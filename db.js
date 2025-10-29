// db.js
import mongoose from "mongoose";

const createdb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ DB Connected Successfully");
  } catch (err) {
    console.error("❌ DB Connection Failed:", err.message);
    process.exit(1); // process band ho jaye agar connection fail ho
  }
};

export default createdb;
