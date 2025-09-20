import React, { useState } from "react";
import Container from "../components/Container";
import { FaGoogle, FaGithub } from "react-icons/fa";
import { Eye, EyeOff } from "lucide-react";
import { NavLink } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-gray-50 px-4">
      <Container className="flex justify-center w-full">
        <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-6 sm:p-8">
          {/* Title */}
          <h2 className="text-center text-2xl sm:text-3xl font-bold uppercase tracking-wide text-gray-800 mb-8">
            Register
          </h2>

          {/* Name */}
          <div className="mb-5">
            <label
              htmlFor="name"
              className="block text-gray-600 font-medium mb-2"
            >
              Full Name
            </label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, name: e.target.value }))
              }
              placeholder="Enter your name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Email */}
          <div className="mb-5">
            <label
              htmlFor="email"
              className="block text-gray-600 font-medium mb-2"
            >
              Email
            </label>
            <input
              type="text"
              id="email"
              value={formData.email}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, email: e.target.value }))
              }
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div className="mb-5">
            <label
              htmlFor="password"
              className="block text-gray-600 font-medium mb-2"
            >
              Password
            </label>
            <div className="flex items-center px-4 py-2 justify-between border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-blue-500">
              <input
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, password: e.target.value }))
                }
                id="password"
                placeholder="Enter your password"
                className="w-full outline-none"
              />
              <div onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <Eye size={16} /> : <EyeOff size={16} />}
              </div>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="mb-5">
            <label
              htmlFor="confirmPassword"
              className="block text-gray-600 font-medium mb-2"
            >
              Confirm Password
            </label>
            <div className="flex items-center px-4 py-2 justify-between border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-blue-500">
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    confirmPassword: e.target.value,
                  }))
                }
                id="confirmPassword"
                placeholder="Re-enter your password"
                className="w-full outline-none"
              />
              <div onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                {showConfirmPassword ? <Eye size={16} /> : <EyeOff size={16} />}
              </div>
            </div>
          </div>

          {/* Button */}
          <button
            type="button"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition duration-300"
          >
            Register
          </button>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-grow h-px bg-gray-300"></div>
            <span className="px-3 text-gray-400 text-sm">OR</span>
            <div className="flex-grow h-px bg-gray-300"></div>
          </div>

          {/* Social Login */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button className="w-full flex items-center justify-center gap-2 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition">
              <FaGoogle size={18} />
              Google
            </button>
            <button className="w-full flex items-center justify-center gap-2 py-3 bg-gray-800 hover:bg-black text-white rounded-lg font-medium transition">
              <FaGithub size={18} />
              GitHub
            </button>
          </div>

          {/* Login link */}
          <p className="text-center text-gray-600 text-sm mt-6">
            Already have an account?{" "}
            <NavLink to="/login" className="text-blue-600 hover:underline">
              Login
            </NavLink>
          </p>
        </div>
      </Container>
    </div>
  );
};

export default Register;
