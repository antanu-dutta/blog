import React, { useEffect, useState } from "react";
import { Route, Routes, useNavigate, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Register from "./pages/Register";
import BlogDetails from "./pages/BlogDetails";
import NotFound from "./pages/NotFound";
import Profile from "./pages/Profile";
import DashboardHome from "./pages/DashboardHome";
import AddBlogs from "./pages/AddBlogs";
import Blogs from "./pages/Blogs";
import { Toaster } from "react-hot-toast";

const App = () => {
  const location = useLocation();

  // hide header/footer if current path starts with /dashboard
  const hideLayout = location.pathname.startsWith("/dashboard");

  return (
    <>
      {!hideLayout && <Header />}
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="" element={<DashboardHome />} />
          <Route path="addBlog" element={<AddBlogs />} />
          <Route path="blogs" element={<Blogs />} />
          <Route path="profile" element={<Profile />} />
        </Route>
        <Route path="/blog/:id" element={<BlogDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
};

export default App;
