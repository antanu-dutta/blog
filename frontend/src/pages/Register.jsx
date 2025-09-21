import React, { useEffect, useState } from "react";
import Container from "../components/Container";
import { FaGoogle, FaGithub } from "react-icons/fa";
import { Eye, EyeOff } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { registerSchema } from "../validators/register.validators";
import toast from "react-hot-toast";
import WaveLoader from "../loaders/WaveLoader";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { register, verifyOtp } = useAuth();
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [step, setStep] = useState("register");
  const [otp, setOtp] = useState("");
  const [counter, setCounter] = useState(5);
  const [active, setActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFormSubmit = async () => {
    try {
      setError(null);
      const parsed = registerSchema.safeParse(formData);
      if (!parsed.success) {
        return setError(parsed?.error?.issues?.[0].message);
      }
      if (formData.password !== formData.confirmPassword) {
        return setError(`Password didn't match`);
      }
      setLoading(true);
      const response = await register(parsed.data);
      if (!response.success) {
        setLoading(false);
        return toast.error(response.message);
      }
      setStep("otp");
      setActive(true);
      setLoading(false);

      return toast.success(response.message);
    } catch (error) {
      setLoading(false);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = async () => {
    try {
      setError(null);
      setLoading(true);
      const response = await verifyOtp({ otp, email: formData.email });
      if (!response.success)
        return setError(response?.message || "Something went wrong");
      setLoading(false);
      setError(null);
      toast.success(response.message);
      navigate("/login");
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (!active) return;

    const interval = setInterval(() => {
      setCounter((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [active]);

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-gray-50 px-4 py-10">
      <Container className="flex justify-center w-full">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 sm:p-10 transition-all duration-300">
          <h2 className="text-center text-3xl font-extrabold text-gray-800 mb-8">
            {step === "register" ? "Create Account" : "Verify OTP"}
          </h2>

          {step === "register" ? (
            <div className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-gray-600 font-medium mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm transition"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-600 font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm transition"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-gray-600 font-medium mb-2">
                  Password
                </label>
                <div className="flex items-center border border-gray-300 rounded-xl px-4 py-2 focus-within:ring-2 focus-within:ring-blue-400 transition shadow-sm">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        password: e.target.value,
                      }))
                    }
                    placeholder="Enter your password"
                    className="w-full outline-none"
                  />
                  <div
                    onClick={() => setShowPassword(!showPassword)}
                    className="cursor-pointer text-gray-500"
                  >
                    {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                  </div>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-gray-600 font-medium mb-2">
                  Confirm Password
                </label>
                <div className="flex items-center border border-gray-300 rounded-xl px-4 py-2 focus-within:ring-2 focus-within:ring-blue-400 transition shadow-sm">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        confirmPassword: e.target.value,
                      }))
                    }
                    placeholder="Re-enter password"
                    className="w-full outline-none"
                  />
                  <div
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="cursor-pointer text-gray-500"
                  >
                    {showConfirmPassword ? (
                      <Eye size={18} />
                    ) : (
                      <EyeOff size={18} />
                    )}
                  </div>
                </div>
              </div>

              {error && (
                <p className="text-sm text-red-500 tracking-wider">{error}</p>
              )}

              {/* Register Button */}
              <button
                onClick={() => handleFormSubmit()}
                className="w-full py-3 bg-blue-600 flex items-center justify-center hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg transition disabled:opacity-50"
              >
                {!loading ? "Register" : <WaveLoader />}
              </button>

              {/* Divider */}
              <div className="flex items-center my-4">
                <div className="flex-grow h-px bg-gray-300"></div>
                <span className="px-3 text-gray-400 text-sm">OR</span>
                <div className="flex-grow h-px bg-gray-300"></div>
              </div>

              {/* Social Login */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="w-full flex items-center justify-center gap-2 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-medium transition">
                  <FaGoogle size={18} />
                  Google
                </button>
                <button className="w-full flex items-center justify-center gap-2 py-3 bg-gray-800 hover:bg-black text-white rounded-xl font-medium transition">
                  <FaGithub size={18} />
                  GitHub
                </button>
              </div>

              {/* Login Link */}
              <p className="text-center text-gray-600 text-sm mt-6">
                Already have an account?{" "}
                <NavLink to="/login" className="text-blue-600 hover:underline">
                  Login
                </NavLink>
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <label className="block text-gray-600 font-medium mb-2">
                Enter OTP
              </label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter OTP"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm transition"
              />

              <div className="flex justify-between items-center mt-2 text-sm text-gray-600">
                <span>Resend OTP in: {counter}s</span>
                <button
                  className={`text-blue-500 font-medium ${
                    active ? "cursor-not-allowed opacity-50" : "hover:underline"
                  }`}
                  disabled={active}
                  onClick={() => {
                    setCounter(30);
                    setActive(true);
                  }}
                >
                  Resend
                </button>
              </div>

              <button
                onClick={handleOtpSubmit}
                className="w-full mt-6 py-3 flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg transition disabled:opacity-50"
              >
                {!loading ? "Verify OTP" : <WaveLoader />}
              </button>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
};

export default Register;
