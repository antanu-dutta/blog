import { Calendar, MoveRight, User } from "lucide-react";
import React from "react";
import { NavLink } from "react-router-dom";

const BlogCard = ({ data }) => {
  const { id, title, thumbnail, description, author, publishedAt } = data;
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      {/* Thumbnail */}
      <img
        src={thumbnail}
        alt="Blog Thumbnail"
        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
      />

      {/* Content */}
      <div className="p-5 flex flex-col justify-between h-[260px]">
        <div>
          {/* Title */}
          <p className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
            {title}
          </p>
          {/* Description */}
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
            {description}
          </p>
        </div>

        {/* Meta Info */}
        <div className="mt-4 text-gray-500 text-xs flex justify-between">
          <p className="flex items-center gap-2">
            <User size={16} />
            <span className="font-medium text-gray-700">{author}</span>
          </p>
          <p className="flex items-center gap-2">
            <Calendar size={16} /> {publishedAt}
          </p>
        </div>

        {/* Read More Button */}
        <NavLink to={`/blog/${id}`}>
          <button className="mt-6 flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-all duration-300">
            Read More <MoveRight size={16} />
          </button>
        </NavLink>
      </div>
    </div>
  );
};

export default BlogCard;
