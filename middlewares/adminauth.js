// server/middlewares/AuthAdmin.js
import jwt from "jsonwebtoken";

const AuthAdmin = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ success: false, message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ role check
    if (!decoded || decoded.role !== "admin") {
      return res.status(403).json({ success: false, message: "Access denied. Admins only." });
    }

    req.user = decoded;
    next();
  } catch (err) {
    console.error("AuthAdmin error:", err.message);
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
};

export default AuthAdmin;
