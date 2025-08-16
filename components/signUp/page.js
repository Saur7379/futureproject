"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { useDispatch } from "react-redux";
import {
  setAccessToken,
  setRefreshToken,
  setUserDetails,
} from "@/components/src/store/authentication/Authentication"; // ✅ Fixed path
import Image from "next/image";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  // const dispatch = useDispatch();

  // const MainServer = "https://your-api-domain.com/"; // ✅ Define base URL

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`${MainServer}api/login-user/`, {
        username,
        password,
      });

      if ([200, 201, 202].includes(response.status)) {
        const user = response.data.user_data;

        dispatch(setAccessToken(response.data.access_token));
        dispatch(setRefreshToken(response.data.refresh_token)); // ✅ Correct token field
        dispatch(setUserDetails(user));

        toast.success("Login successful!");

        if (user.is_root_user) {
          router.push("/categories");
        } else {
          router.push("/accountSetUp");
        }
      } else {
        toast.error("Invalid credentials");
      }
    } catch (error) {
      console.error("Login Error:", error);
      toast.error(
        error.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex font-sans bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100">
      
  <ToastContainer position="top-right" autoClose={5000} theme="light" />
      {/* Glowing Background Blobs */}
      <div className="absolute -top-20 -left-20 w-60 h-60 bg-pink-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-indigo-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute top-1/3 -right-32 w-72 h-72 bg-blue-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
  {/* Left Section */}
  <div className="flex flex-1 p-4 flex-col gap-6 md:gap-8">
    <div className="max-w-sm mx-auto flex flex-col h-full">
      {/* Heading & Paragraph */}
      <div className="text-center mt-12 md:mt-24 lg:mt-36">
        <h1 className="text-xl md:text-2xl font-bold text-gray-800">
          Join us and get started!
        </h1>
        <p className="text-sm md:text-base text-gray-600 mt-2">
          Sign in to access powerful features and manage your dashboard.
        </p>
      </div>

      {/* Image */}
      <div className="flex-1 flex items-center justify-center mt-6">
        <div className="relative w-full max-w-xs md:max-w-sm lg:max-w-md h-48 md:h-64 lg:h-80">
          <Image
            src={"/images/login1.png"}
            alt="Employee Management Illustration"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>
    </div>
  </div>

  {/* Right Section */}
  <div className="w-full md:w-1/2 flex items-center justify-center p-6">
    <div className="w-full max-w-md rounded-xl shadow-2xl p-8 bg-white/90 backdrop-blur-md border border-gray-200">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Welcome Back</h1>
        <p className="text-sm text-gray-500 mt-1">
          Sign in to securely access your dashboard
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleLogin} className="space-y-5">
        {/* Username */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Email / Login ID
          </label>
          <input
            id="email"
            type="text"
            placeholder="you@example.com"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="block w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Password */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <a
              href="/login/forgotpass"
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              Forgot?
            </a>
          </div>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="block w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <button
              type="button"
              className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 px-4 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition duration-200 font-medium"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      {/* Sign Up Link */}
      <div className="mt-6 text-center text-sm">
        <span className="text-gray-600">New to My Company? </span>
        <a
          href="/register"
          className="text-blue-600 hover:text-blue-800 font-medium"
        >
          Create your account
        </a>
      </div>
    </div>
  </div>
</div>


  );
}
