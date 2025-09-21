import argon2 from "argon2";
import jwt from "jsonwebtoken";
import fs from "fs/promises";
import User from "../models/auth.model.js";
import Otp from "../models/otp.model.js";
import { response } from "../utils/response.js";
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resendEmailSchema,
  resetPasswordSchema,
  verifyEmailSchema,
  verifyForgetPasswordSchema,
} from "../validators/auth.validator.js";
import { generateOTP } from "../utils/generateOtp.js";
import {
  sendPasswordVerificationMail,
  sendVerificationMail,
} from "../services/auth.service.js";
import mongoose from "mongoose";
import cloudinary from "../config/cloudinary.js";

// register user
export const register = async (req, res) => {
  try {
    // 1. Validate request body
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      return res
        .status(400)
        .json(response(false, parsed.error.issues[0].message));
    }

    const { email, name, password } = parsed.data;

    // 2. Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser && existingUser.isVerified) {
      return res.status(409).json(response(false, "User already exists"));
    }

    // 3. If exists but not verified, resend OTP
    if (existingUser && !existingUser.isVerified) {
      const otp = generateOTP();
      try {
        await sendVerificationMail({ email: existingUser.email, otp });
        const isOtpExists = await Otp.findOne({ userId: existingUser._id });
        if (!isOtpExists) {
          await Otp.create({
            userId: existingUser._id,
            otp,
            type: "EMAIL_VERIFICATION",
            expiresAt: new Date(Date.now() + 1000 * 60 * 5),
          });
          return res
            .status(200)
            .json(response(true, "Verification email resent successfully"));
        }
        return res
          .status(200)
          .json(response(true, "Verification email resent successfully"));
      } catch (error) {
        console.error("Error sending verification email:", error.message);
        return res
          .status(500)
          .json(response(false, "Failed to send verification email"));
      }
    }

    // 4. Create new user
    let hashedPassword;
    try {
      hashedPassword = await argon2.hash(password);
    } catch (err) {
      console.error("Password hashing failed:", err.message);
      return res.status(500).json(response(false, "Error creating account"));
    }

    const user = await User.create({ name, email, password: hashedPassword });

    // 5. Send OTP email
    const otp = generateOTP();
    try {
      await sendVerificationMail({ email: user.email, otp });
      await Otp.create({
        userId: user._id,
        otp,
        type: "EMAIL_VERIFICATION",
        expiresAt: new Date(Date.now() + 1000 * 60 * 5),
      });
      return res
        .status(201)
        .json(
          response(true, "User registered. Verification email sent.", user)
        );
    } catch (error) {
      console.error("Error sending verification email:", error.message);
      return res
        .status(500)
        .json(response(false, "User created but email not sent", user));
    }
  } catch (error) {
    console.error("Unexpected register error:", error.message);
    return res.status(500).json(response(false, "Internal Server Error"));
  }
};

// verify user
export const verifyEmail = async (req, res) => {
  try {
    // 1. Validate request body
    const parsed = verifyEmailSchema.safeParse(req.body);
    if (!parsed.success) {
      return res
        .status(400)
        .json(response(false, parsed.error?.issues?.[0].message));
    }
    const { email, otp } = parsed.data;

    // 2. Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json(response(false, "User doesn't exist"));
    }

    // 3. Already verified?
    if (user.isVerified) {
      return res.status(409).json(response(false, "User already verified"));
    }

    // 4. Find OTP for this user
    const otpRecord = await Otp.findOne({ userId: user._id });
    if (!otpRecord) {
      return res.status(400).json(response(false, "OTP expired or not found"));
    }

    // 5. Check expiration
    if (otpRecord.expiresAt < new Date()) {
      await Otp.deleteOne({ userId: user._id });
      return res.status(400).json(response(false, "OTP has expired"));
    }

    // 6. Match OTP
    if (otpRecord.otp !== otp) {
      return res.status(400).json(response(false, "Invalid OTP"));
    }

    // 7. Mark user verified
    user.isVerified = true;
    await user.save();

    // 8. Cleanup OTP
    await Otp.deleteOne({ userId: user._id });

    return res
      .status(200)
      .json(
        response(true, "Email verified successfully", { userId: user._id })
      );
  } catch (error) {
    console.error("verifyEmail error:", error);
    return res.status(500).json(response(false, "Internal server error"));
  }
};

export const resendOtp = async (req, res) => {
  try {
    // 1. Validate request

    const parsed = resendEmailSchema.safeParse(req.body);
    if (!parsed.success) {
      return res
        .status(400)
        .json(response(false, parsed.error?.issues?.[0].message));
    }

    const { email } = parsed.data;

    // 2. Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json(response(false, "User doesn't exist"));
    }

    // 3. Prevent resending OTP if user already verified
    if (user.isVerified) {
      return res.status(409).json(response(false, "User already verified"));
    }

    // 4. Delete old OTPs for this user (cleanup)
    await Otp.deleteMany({ userId: user._id, type: "EMAIL_VERIFICATION" });

    // 5. Generate new OTP
    const otp = generateOTP();

    // 6. Store OTP in DB with expiry
    await Otp.create({
      userId: user._id,
      otp,
      type: "EMAIL_VERIFICATION",
      expiresAt: new Date(Date.now() + 1000 * 60 * 5), // 5 minutes
    });

    // 7. Send OTP email
    await sendVerificationMail({ email: user.email, otp });

    // 8. Send success response
    return res
      .status(200)
      .json(
        response(true, "OTP resent successfully. Please check your email.")
      );
  } catch (error) {
    console.error("resendOtp error:", error);
    return res.status(500).json(response(false, "Internal Server Error"));
  }
};

export const login = async (req, res) => {
  try {
    // ✅ Step 1: Validate Input
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res
        .status(400)
        .json(response(false, parsed.error?.issues?.[0].message));
    }

    const { email, password } = parsed.data;

    // ✅ Step 2: Check user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json(response(false, "User not found"));
    }

    // ✅ Step 3: Check if email verified
    if (!user.isVerified) {
      return res
        .status(403)
        .json(response(false, "Please verify your email before logging in"));
    }

    // ✅ Step 4: Compare password
    const isMatch = await argon2.verify(user.password, password);
    if (!isMatch) {
      return res.status(401).json(response(false, "Invalid credentials"));
    }

    // ✅ Step 5: Generate JWT Token
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" } // 7 days validity
    );

    // Step 6: send token in cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // only https in prod
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // ✅ Step 7: Send response
    return res.status(200).json(
      response(true, "Login successful", {
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      })
    );
  } catch (error) {
    console.error(error);
    return res.status(500).json(response(false, "Internal Server Error"));
  }
};

export const profile = async (req, res) => {
  try {
    // req.user is set by authMiddleware
    const userId = req.user.id;

    const user = await User.findById(userId).select("-password"); // remove password field
    if (!user) {
      return res.status(404).json(response(false, "User not found"));
    }

    return res
      .status(200)
      .json(response(true, "Profile fetched successfully", user));
  } catch (error) {
    console.error(error);
    return res.status(500).json(response(false, "Internal Server Error"));
  }
};

// forget password
export const forgetPassword = async (req, res) => {
  try {
    // 1. Validate request
    const parsed = forgotPasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      return res
        .status(400)
        .json(response(false, parsed.error?.issues?.[0].message));
    }

    const { email } = parsed.data;

    // 2. Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json(response(false, "User not found"));
    }

    // 3. Delete any old OTPs for this user
    await Otp.deleteMany({ userId: user._id, type: "PASSWORD_RESET" });

    // 4. Generate new OTP
    const otp = generateOTP();
    await Otp.create({
      userId: user._id,
      otp,
      type: "PASSWORD_RESET",
      expiresAt: new Date(Date.now() + 1000 * 60 * 5), // 5 mins
    });

    // 5. Send email
    await sendPasswordVerificationMail({ email: user.email, otp });

    return res
      .status(200)
      .json(response(true, "New OTP sent to your registered email"));
  } catch (error) {
    console.error("Error in resendPasswordOtp:", error);
    return res.status(500).json(response(false, "Internal server error"));
  }
};

// verify forget password otp
export const verifyForgetPassword = async (req, res) => {
  try {
    const parsed = verifyForgetPasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      return res
        .status(400)
        .json(response(false, parsed.error?.issues?.[0].message));
    }

    const { email, otp } = parsed.data;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json(response(false, "User not found"));
    const otpRecord = await Otp.findOne({ userId: user._id });
    if (!otpRecord) {
      return res.status(400).json(response(false, "OTP expired or not found"));
    }

    // 5. Check expiration
    if (otpRecord.expiresAt < new Date()) {
      await Otp.deleteOne({ userId: user._id });
      return res.status(400).json(response(false, "OTP has expired"));
    }

    // 6. Match OTP
    if (otpRecord.otp !== otp) {
      return res.status(400).json(response(false, "Invalid OTP"));
    }

    await Otp.deleteMany({ userId: user._id, type: "PASSWORD_RESET" });
    return res.status(200).json(response(false, "Otp validated"));
  } catch (error) {
    console.error(error);
    res.status(500).json(response(false, "Internal Server Error"));
  }
};

export const resetPassword = async (req, res) => {
  try {
    // Validate request body
    const parsed = resetPasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      return res
        .status(400)
        .json(response(false, parsed.error?.issues?.[0].message));
    }

    const { email, newPassword } = parsed.data;
    console.log(newPassword);

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json(response(false, "User not found"));
    }

    // Hash new password
    const hashedPassword = await argon2.hash(newPassword);

    // Update password
    user.password = hashedPassword;
    await user.save();

    return res.status(200).json(response(true, "Password reset successfully"));
  } catch (error) {
    console.error(error);
    res.status(500).json(response(false, "Internal Server Error"));
  }
};

// update user
export const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    if (!mongoose.isValidObjectId(id))
      return res.status(400).json(response(false, "Invalid Id"));

    const user = await User.findById(id);
    if (!user) res.status(404).json(response(false, "User not found"));
    let result;
    if (req.file) {
      try {
        result = await cloudinary.uploader.upload(req.file.path, {
          folder: "blogs",
          resource_type: "image",
        });
        fs.unlink(req.file.path);
      } catch (error) {
        console.error("cloudinary upload failed");
        await fs.unlink(req.file.path);
      }
    }
    user.name = name || user.name;
    user.profilePic = result.secure_url || null;
    await user.save();
    res.status(200).json(response(false, "User updated Successfully"));
  } catch (error) {
    console.error(error);
    res.status(500).json(response(false, "Internal Server Error"));
  }
};
