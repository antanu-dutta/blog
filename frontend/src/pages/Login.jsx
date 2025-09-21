import React, { useState } from "react";
import Container from "../components/Container";
import { FaGoogle, FaGithub } from "react-icons/fa";
import { Eye, EyeOff } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { loginSchema } from "../validators/login.validators";
import WaveLoader from "../loaders/WaveLoader";
import toast from "react-hot-toast";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login, setUser } = useAuth();

  const handleLogin = async () => {
    try {
      const parsed = loginSchema.safeParse(formData);
      if (!parsed.success) return setError(parsed?.error?.issues?.[0].message);
      setLoading(true);
      const response = await login(formData);
      if (!response.success) {
        setLoading(false);
        return setError(response.message);
      }
      setUser(response.data.user);
      toast.success(response?.message);

      return navigate("/");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-gray-50 px-4">
      <Container className="flex justify-center w-full">
        <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-6 sm:p-8">
          {/* Title */}
          <h2 className="text-center text-2xl sm:text-3xl font-bold uppercase tracking-wide text-gray-800 mb-8">
            Login
          </h2>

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
            <div className="flex items-center px-4 py-2 justify-between border border-gray-300 rounded-lg focus-within:outline-none focus-within:ring-2 focus-within:ring-blue-500">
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

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between mb-6 text-sm">
            <label className="flex items-center gap-2 text-gray-600">
              <input type="checkbox" className="w-4 h-4 text-blue-500" />
              Remember me
            </label>
            <a href="#" className="text-blue-600 hover:underline font-medium">
              Forgot Password?
            </a>
          </div>

          {error && (
            <p className="text-sm mb-6 text-red-500 tracking-wider">{error}</p>
          )}

          {/* Button */}
          <button
            onClick={handleLogin}
            type="button"
            className="w-full py-3 flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition duration-300"
          >
            {!loading ? "  Login" : <WaveLoader />}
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

          {/* Signup link */}
          <p className="text-center text-gray-600 text-sm mt-6">
            Don’t have an account?{" "}
            <NavLink to="/register" className="text-blue-600 hover:underline">
              Sign up
            </NavLink>
          </p>
        </div>
      </Container>
    </div>
  );
};

export default Login;
