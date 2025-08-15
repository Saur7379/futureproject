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
    <div className="min-h-screen w-full flex font-sans  h-[100%]">
      <ToastContainer position="top-right" autoClose={5000} theme="light" />

      {/* Left Section */}
      <div className="hidden md:flex flex-1 p-4 flex-col gap-4">
        <div className="max-w-sm mx-auto flex flex-col h-full">
          {/* Heading & Paragraph - placed at top */}
          <div className="text-center mt-36">
            <h1 className="text-lg font-bold mt-2 text-gray-800">
              Join us and get started!
            </h1>
            <p className="text-xs opacity-80 mt-1">
              Sign In to access powerful features and manage your dashboard.
            </p>
          </div>

          {/* Image below the text */}
          <div className="flex-1 flex items-center justify-center mt-4">
            <div className="relative w-full h-full">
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
      <div className="w-full md:w-1/2 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-md shadow-[0_4px_12px_rgba(0,0,0,0.15)] p-12">
          <div className="text-center mb-4">
            <h1 className="text-xl font-bold text-gray-900">Welcome Back</h1>
            <p className="text-sm text-gray-600 mt-1">
              Sign in to access your dashboard
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-3">
            {/* Username */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email / Login Id
              </label>
              <input
                id="email"
                type="text"
                className="block w-full px-3 py-2 border border-gray-300 rounded-md"
                placeholder="you@example.com"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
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
                  className="text-sm text-[#1a2a6c] font-medium"
                >
                  Forgot?
                </a>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-2 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-2 text-white bg-[#1a2a6c] rounded-md hover:bg-[#2a3b8d]"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-4 text-center text-sm flex flex-col items-center gap-1">
            <span> This is My Company?</span>
            <a
              href="/signUp"
              className="text-[#1a2a6c] hover:text-[#2a3b8d] font-medium"
            >
              Create your account
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
