import express from "express";
import {
  login,
  register,
  resendOtp,
  verifyEmail,
  profile,
  forgetPassword,
  verifyForgetPassword,
  resetPassword,
  update,
} from "../controllers/auth.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { uploads } from "../middlewares/upload.middleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/verify-email", verifyEmail);
router.post("/resend-email-otp", resendOtp);
router.put("/forget-password", forgetPassword);
router.post("/verify-forget-password", verifyForgetPassword);
router.put("/reset-password", resetPassword);
router.post("/login", login);
router.put("/update/:id", uploads.single("image"), update);
router.get("/profile", authMiddleware, profile);

export default router;
