import React from "react";

const BlogStats = ({ blogs }) => {
  const totalViews = blogs.reduce((sum, blog) => sum + blog.views, 0);
  const totalLikes = blogs.reduce((sum, blog) => sum + blog.likes, 0);
  const totalComments = blogs.reduce((sum, blog) => sum + blog.comments, 0);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-6">
      <StatCard title="Total Blogs" value={blogs.length} />
      <StatCard title="Total Views" value={totalViews} color="text-blue-600" />
      <StatCard title="Total Likes" value={totalLikes} color="text-red-500" />
      <StatCard title="Comments" value={totalComments} color="text-green-600" />
    </div>
  );
};

const StatCard = ({ title, value, color }) => (
  <div className="bg-gradient-to-br from-white to-gray-50 p-5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">
    <div className="text-sm text-gray-500 mb-2">{title}</div>
    <div
      className={`text-2xl sm:text-3xl font-extrabold ${
        color || "text-gray-900"
      }`}
    >
      {value.toLocaleString()}
    </div>
  </div>
);

export default BlogStats;
