import express from "express";
import {
  createBlog,
  deleteBlog,
  getBlogs,
  updateBlog,
} from "../controllers/blog.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { uploads } from "../middlewares/upload.middleware.js";

const router = express.Router();

router.post("/create", authMiddleware, uploads.single("image"), createBlog);
router.get("/blogs", authMiddleware, getBlogs);
router.put("/update/:id", authMiddleware, updateBlog);
router.delete("/delete/:id", authMiddleware, deleteBlog);

export default router;
