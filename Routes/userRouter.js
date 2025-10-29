import express from "express";
import { signUp, logIn, AdminLogin } from "../Controllers/controllers.js";

const router = express.Router();

// Signup
router.post("/signup", signUp);

// Login
router.post("/login", logIn);

// Admin Login
router.post("/admin", AdminLogin);

export default router;
