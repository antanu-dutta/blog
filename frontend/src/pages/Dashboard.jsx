import React, { useState } from "react";
import {
  Menu,
  X,
  Home,
  Settings,
  User,
  CirclePlus,
  Newspaper,
} from "lucide-react";
import { Link, Outlet } from "react-router-dom";
import profilePic from "../../../../../1671550582278.jpg";

const Dashboard = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 md:static md:w-[300px]
         transition-transform duration-300 ease-in-out bg-white shadow-lg z-40`}
      >
        <div className="p-6 border-b flex items-center justify-center w-full gap-6">
          {/* <h2 className="text-2xl font-bold text-blue-600">Dashboard</h2> */}
          <div className="w-[50px] h-[50px] rounded-full overflow-hidden">
            <img
              src={profilePic}
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
          <p>Antanu Dutta</p>
        </div>
        <nav className="p-4 space-y-3">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 p-2 rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
          >
            <Home size={18} /> Home
          </Link>

          <Link
            to="/dashboard/addBlog"
            className="flex items-center gap-3 p-2 rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
          >
            <CirclePlus size={18} /> Add Blog
          </Link>
          <Link
            to="/dashboard/blogs"
            className="flex items-center gap-3 p-2 rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
          >
            <Newspaper size={18} /> View Blogs
          </Link>
          <Link
            to="/settings"
            className="flex items-center gap-3 p-2 rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
          >
            <Settings size={18} /> Settings
          </Link>
        </nav>
      </div>

      {/* Mobile Toggle Button */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 bg-white p-2 rounded-lg shadow-md"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Main Content */}
      <div className="p-2 w-full">
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;
