import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    tags: [String],
    image: { type: String, default: "" },
    views: { type: Number, default: 0 },
    likes: { type: Number, default: 0 },
    comments: [
      {
        user: mongoose.Schema.Types.ObjectId, // you can also store userId if you have users
        ref: "User",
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

export default mongoose.model("Blog", blogSchema);
