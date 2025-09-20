import React, { useState } from "react";
import BlogStats from "../components/BlogStats";
import BlogFilters from "../components/BlogFilters";
import BlogTable from "../components/BlogTable";
import BlogCardMobile from "../components/BlogCardMobile";
import Pagination from "../components/Pagination";
import DeleteModal from "../components/DeleteModal";
import UpdateModal from "../components/UpdateModal";

const Blogs = () => {
  const [blogs, setBlogs] = useState([
    {
      id: 1,
      title: "Understanding React 18",
      category: "React",
      views: 120,
      likes: 45,
      comments: 12,
      date: "2024-03-15",
      status: "Published",
    },
    {
      id: 2,
      title: "Node.js Authentication",
      category: "Backend",
      views: 90,
      likes: 32,
      comments: 8,
      date: "2024-03-14",
      status: "Published",
    },
    {
      id: 3,
      title: "Intro to AI & ML",
      category: "AI",
      views: 150,
      likes: 60,
      comments: 25,
      date: "2024-03-13",
      status: "Draft",
    },
    {
      id: 4,
      title: "CSS Grid Mastery",
      category: "Frontend",
      views: 85,
      likes: 28,
      comments: 6,
      date: "2024-03-12",
      status: "Published",
    },
    {
      id: 5,
      title: "Python Data Science",
      category: "Python",
      views: 95,
      likes: 38,
      comments: 14,
      date: "2024-03-11",
      status: "Draft",
    },
    {
      id: 6,
      title: "GraphQL Fundamentals",
      category: "Backend",
      views: 75,
      likes: 22,
      comments: 9,
      date: "2024-03-10",
      status: "Published",
    },
  ]);

  const [currentPage, setCurrentPage] = useState(1);
  const [blogsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [updateForm, setUpdateForm] = useState({
    title: "",
    category: "",
    description: "",
  });

  // Get unique categories for filter
  const categories = [...new Set(blogs.map((blog) => blog.category))];

  // Filter blogs based on search and category
  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch = blog.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      filterCategory === "" || blog.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  // Pagination logic
  const indexOfLast = currentPage * blogsPerPage;
  const indexOfFirst = indexOfLast - blogsPerPage;
  const currentBlogs = filteredBlogs.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);

  const handleDelete = (blog) => {
    setSelectedBlog(blog);
    setShowDeleteModal(true);
  };

  const handleUpdate = (blog) => {
    setSelectedBlog(blog);
    setUpdateForm({
      title: blog.title,
      category: blog.category,
      description: "",
    });
    setShowUpdateModal(true);
  };

  const confirmDelete = () => {
    setBlogs(blogs.filter((b) => b.id !== selectedBlog.id));
    setShowDeleteModal(false);
    setSelectedBlog(null);
  };

  const saveUpdate = () => {
    setBlogs(
      blogs.map((blog) =>
        blog.id === selectedBlog.id
          ? { ...blog, title: updateForm.title, category: updateForm.category }
          : blog
      )
    );
    setShowUpdateModal(false);
    setSelectedBlog(null);
  };

  // Calculate total stats
  // const totalViews = blogs.reduce((sum, blog) => sum + blog.views, 0);
  // const totalLikes = blogs.reduce((sum, blog) => sum + blog.likes, 0);
  // const totalComments = blogs.reduce((sum, blog) => sum + blog.comments, 0);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <h1 className="text-2xl font-bold mb-4">Blog Dashboard</h1>

      <BlogStats blogs={blogs} />
      <BlogFilters
        {...{
          searchTerm,
          setSearchTerm,
          filterCategory,
          setFilterCategory,
          categories,
        }}
      />

      {/* Desktop Table */}
      <BlogTable
        blogs={currentBlogs}
        handleUpdate={handleUpdate}
        handleDelete={handleDelete}
      />

      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4">
        {currentBlogs.map((blog) => (
          <BlogCardMobile
            key={blog.id}
            blog={blog}
            handleUpdate={handleUpdate}
            handleDelete={handleDelete}
          />
        ))}
      </div>

      {/* Pagination */}
      <Pagination
        {...{
          currentPage,
          totalPages,
          setCurrentPage,
          indexOfFirst,
          indexOfLast,
          totalItems: filteredBlogs.length,
        }}
      />

      {/* Modals */}
      {showDeleteModal && (
        <DeleteModal
          selectedBlog={selectedBlog}
          confirmDelete={confirmDelete}
          setShowDeleteModal={setShowDeleteModal}
        />
      )}
      {showUpdateModal && (
        <UpdateModal
          categories={categories}
          updateForm={updateForm}
          setUpdateForm={setUpdateForm}
          saveUpdate={saveUpdate}
          setShowUpdateModal={setShowUpdateModal}
        />
      )}
    </div>
  );
};

export default Blogs;
