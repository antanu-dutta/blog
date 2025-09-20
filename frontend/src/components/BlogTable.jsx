import React, { useState } from "react";
import { Pencil, Trash2, Eye, Heart, MessageSquare } from "lucide-react";

const BlogTable = ({ blogs, handleUpdate, handleDelete }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 5;

  // Pagination logic
  // const indexOfLast = currentPage * blogsPerPage;
  // const indexOfFirst = indexOfLast - blogsPerPage;
  // const currentBlogs = blogs.slice(indexOfFirst, indexOfLast);
  // const totalPages = Math.ceil(blogs.length / blogsPerPage);

  return (
    <div className="bg-white shadow-md rounded-xl overflow-hidden">
      {/* Desktop table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-center">Stats</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {blogs.map((blog) => (
              <tr key={blog.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 font-medium">{blog.title}</td>
                <td className="px-6 py-4">{blog.category}</td>
                <td className="px-6 py-4">{blog.date}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      blog.status === "Published"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {blog.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-4">
                    <Stat icon={<Eye size={14} />} value={blog.views} />
                    <Stat
                      icon={<Heart size={14} />}
                      value={blog.likes}
                      color="text-red-500"
                    />
                    <Stat
                      icon={<MessageSquare size={14} />}
                      value={blog.comments}
                      color="text-blue-500"
                    />
                  </div>
                </td>
                <td className="px-6 py-4 flex justify-end gap-2">
                  <button
                    onClick={() => handleUpdate(blog)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(blog)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      {/* <div className="lg:hidden divide-y divide-gray-100">
        {currentBlogs.map((blog) => (
          <div
            key={blog.id}
            className="p-4 flex flex-col gap-3 hover:bg-gray-50 transition"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">{blog.title}</h3>
              <span
                className={`px-2 py-1 text-xs rounded-full ${
                  blog.status === "Published"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {blog.status}
              </span>
            </div>
            <p className="text-sm text-gray-600">{blog.category}</p>
            <p className="text-xs text-gray-400">{blog.date}</p>
            <div className="flex gap-4 mt-2">
              <Stat icon={<Eye size={14} />} value={blog.views} />
              <Stat
                icon={<Heart size={14} />}
                value={blog.likes}
                color="text-red-500"
              />
              <Stat
                icon={<MessageSquare size={14} />}
                value={blog.comments}
                color="text-blue-500"
              />
            </div>
            <div className="flex justify-end gap-2 mt-3">
              <button
                onClick={() => handleUpdate(blog)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
              >
                <Pencil size={16} />
              </button>
              <button
                onClick={() => handleDelete(blog)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div> */}

      {/* Pagination */}
      {/* <div className="flex justify-between items-center p-4 border-t text-sm">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
          className="px-3 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
        >
          Prev
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
          className="px-3 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
        >
          Next
        </button>
      </div> */}
    </div>
  );
};

const Stat = ({ icon, value, color }) => (
  <span className={`flex items-center gap-1 ${color || "text-gray-600"}`}>
    {icon} {value}
  </span>
);

export default BlogTable;
