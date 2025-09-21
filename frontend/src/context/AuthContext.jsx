import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import FullScreenLoader from "../loaders/FullScreenLoader";

const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  //   register user
  const register = async (formData) => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/v1/auth/register",
        formData,
        { withCredentials: true }
      );
      return response.data;
    } catch (error) {
      console.error(error);
      return error?.response?.data || "Something went wrong";
      // throw error?.response?.data || new Error("Registration failed");
    }
  };

  // verify otp
  const verifyOtp = async ({ otp, email }) => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/v1/auth/verify-email",
        { otp, email },
        { withCredentials: true }
      );
      return response.data;
    } catch (error) {
      console.log(error);
      return error?.response?.data;
    }
  };

  // login
  const login = async (formData) => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/v1/auth/login",
        formData,
        { withCredentials: true }
      );
      return response?.data;
    } catch (error) {
      console.error(error);
      return error?.response?.data || "Internal Server Error";
    }
  };

  // get me
  const getMe = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/v1/auth/profile",
        {
          withCredentials: true,
        }
      );
      console.log(response?.data?.data);
      setUser(response?.data?.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      return error?.response?.data || "Something went wrong";
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMe();
  }, []);

  if (loading) return <FullScreenLoader show={true} />;

  const value = { register, verifyOtp, login, user, setUser };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
