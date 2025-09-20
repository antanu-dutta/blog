import React from "react";
import { Pencil, Trash2, Eye, Heart, MessageSquare } from "lucide-react";

const BlogCard = ({ blog, handleUpdate, handleDelete }) => (
  <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300  p-4 sm:p-6 flex flex-col h-full">
    {/* Top Section */}
    <div className="flex justify-between items-start mb-4 flex-wrap gap-3">
      <div className="max-w-[75%]">
        <h3 className="font-semibold text-base sm:text-lg text-gray-800 leading-tight mb-2">
          {blog.title}
        </h3>

        {/* Category + Status */}
        <div className="flex flex-wrap gap-2 text-xs sm:text-sm mb-2">
          <span className="px-2 py-1 rounded-full bg-blue-100 text-blue-700 font-medium">
            {blog.category}
          </span>
          <span
            className={`px-2 py-1 rounded-full font-medium ${
              blog.status === "Published"
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {blog.status}
          </span>
        </div>

        {/* Date */}
        <p className="text-xs sm:text-sm text-gray-500">{blog.date}</p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 shrink-0">
        <button
          onClick={() => handleUpdate(blog)}
          className="p-2 sm:p-2.5 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
        >
          <Pencil size={18} />
        </button>
        <button
          onClick={() => handleDelete(blog)}
          className="p-2 sm:p-2.5 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>

    {/* Stats Section */}
    <div className="flex flex-wrap gap-4 text-sm sm:text-base -t pt-3 mt-auto">
      <Stat icon={<Eye size={16} />} value={blog.views} />
      <Stat
        icon={<Heart size={16} />}
        value={blog.likes}
        color="text-red-500"
      />
      <Stat
        icon={<MessageSquare size={16} />}
        value={blog.comments}
        color="text-blue-500"
      />
    </div>
  </div>
);

const Stat = ({ icon, value, color }) => (
  <span
    className={`flex items-center gap-1.5 font-medium ${
      color || "text-gray-600"
    }`}
  >
    {icon} {value}
  </span>
);

export default BlogCard;
