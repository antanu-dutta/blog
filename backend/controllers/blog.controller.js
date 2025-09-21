import fs from "fs/promises";
import cloudinary from "../config/cloudinary.js";

// import User from "../models/auth.model.js";
import Blog from "../models/blog.model.js";
import { response } from "../utils/response.js";
import { blogValidation } from "../validators/blog.validator.js";
import mongoose from "mongoose";
import User from "../models/auth.model.js";

export const createBlog = async (req, res) => {
  try {
    // Check if user is attached to request
    if (!req.user) {
      return res.status(401).json(response(false, "User not found"));
    }

    // Validate request body
    const parsed = blogValidation.safeParse(req.body);
    if (!parsed.success) {
      return res
        .status(400)
        .json(response(false, parsed.error?.issues?.[0]?.message));
    }

    // Check if user exists in DB
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json(response(false, "User not found"));
    }

    let result;
    if (req.file) {
      try {
        // Upload image to Cloudinary
        result = await cloudinary.uploader.upload(req.file.path, {
          folder: "blogs",
          resource_type: "image",
        });

        // Remove file from server after upload
        await fs.unlink(req.file.path);
      } catch (error) {
        console.error("Error while uploading image to Cloudinary:", error);

        // Clean up local file
        if (req.file?.path) {
          await fs.unlink(req.file.path);
        }

        return res
          .status(500)
          .json(response(false, "Image upload failed. Please try again."));
      }
    }

    // Create blog document
    const newBlog = await Blog.create({
      ...parsed.data,
      author: user._id,
      image: result?.secure_url || "",
      likes: [],
    });

    return res
      .status(201)
      .json(response(true, "Blog created successfully", newBlog));
  } catch (error) {
    console.error("Internal Server Error:", error);
    return res.status(500).json(response(false, "Internal Server Error"));
  }
};

export const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;

    if (!req.user) {
      return res.status(401).json(response(false, "User not found"));
    }

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json(response(false, "Invalid Object ID"));
    }

    // Find blog first
    const blog = await Blog.findById(id);
    if (!blog) {
      return res.status(404).json(response(false, "Blog not found"));
    }

    // Optional: check ownership
    if (blog.author.toString() !== req.user.id) {
      return res
        .status(403)
        .json(response(false, "Not authorized to delete this blog"));
    }

    await Blog.findByIdAndDelete(id);

    res.status(200).json(response(true, "Blog deleted successfully"));
  } catch (error) {
    console.error(error);
    res.status(500).json(response(false, "Internal Server Error"));
  }
};

export const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { action, comment } = req.body;

    // Check if user is authenticated
    if (!req.user) {
      return res.status(401).json(response(false, "User not found"));
    }

    // Validate blog ID
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json(response(false, "Invalid blog ID"));
    }

    // Find blog
    const blog = await Blog.findById(id);
    if (!blog) {
      return res.status(404).json(response(false, "Blog not found"));
    }

    console.log(blog);
    // Handle "like" action
    if (action === "like") {
      const userId = req.user.id;

      // Toggle like: if already liked, remove; else add
      const index = blog.likes.findIndex((uid) => uid.toString() === userId);
      if (index === -1) {
        blog.likes.push(userId);
      } else {
        blog.likes.splice(index, 1);
      }

      await blog.save();
      return res
        .status(200)
        .json(
          response(true, "Blog like updated", { likes: blog.likes.length })
        );
    }

    // Handle "comment" action
    if (action === "comment") {
      if (!comment || comment.trim() === "") {
        return res.status(400).json(response(false, "Comment cannot be empty"));
      }

      const user = await User.findById(req.user.id);
      if (!user) {
        return res.status(404).json(response(false, "User not found"));
      }

      const newComment = {
        user: user._id,
        text: comment.trim(),
        createdAt: new Date(),
      };

      blog.comments.push(newComment);
      await blog.save();

      return res
        .status(200)
        .json(response(true, "Comment added successfully", blog.comments));
    }

    // Invalid action
    return res.status(400).json(response(false, "Invalid action"));
  } catch (error) {
    console.error(error);
    return res.status(500).json(response(false, "Internal Server Error"));
  }
};

export const getBlogs = async (req, res) => {
  try {
    // Pagination query params
    const page = parseInt(req.query.page) || 1; // default page 1
    const limit = parseInt(req.query.limit) || 10; // default 10 per page

    // Optional filter: e.g., by author
    const author = req.query.author; // userId
    const query = {};
    if (author) {
      query.author = author;
    }

    // Pagination options
    const options = {
      page,
      limit,
      sort: { createdAt: -1 }, // latest blogs first
      populate: [
        { path: "author", select: "name email" },
        { path: "comments.user", select: "name email" },
      ],
    };

    // Fetch blogs with pagination
    const result = await Blog.paginate(query, options);

    return res.status(200).json(
      response(true, "Blogs fetched successfully", {
        totalDocs: result.totalDocs,
        totalPages: result.totalPages,
        page: result.page,
        limit: result.limit,
        hasNextPage: result.hasNextPage,
        hasPrevPage: result.hasPrevPage,
        blogs: result.docs,
      })
    );
  } catch (error) {
    console.error(error);
    return res.status(500).json(response(false, "Internal Server Error"));
  }
};
