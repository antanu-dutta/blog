import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    tags: [String],
    image: { type: String, default: "" },
    views: { type: Number, default: 0 },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User", default: [] }],
    comments: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        text: String,
        date: { type: Date, default: Date.now },
      },
    ],
    status: {
      type: String,
      enum: ["Published", "Draft"],
      default: "Draft",
    },
    author: {
      type: mongoose.Schema.Types.ObjectId, // reference to User model
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

blogSchema.plugin(mongoosePaginate);

const Blog = mongoose.model("Blog", blogSchema);

export default Blog;
