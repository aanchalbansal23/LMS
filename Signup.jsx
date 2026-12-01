import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CiMail } from "react-icons/ci";
import { TbLockPassword } from "react-icons/tb";
import { FaEye, FaEyeSlash, FaUser } from "react-icons/fa";
import AuthPage from "./AuthPage";
import Header from "@/components/Header";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleOnChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!data.name || !data.email || !data.password || !data.confirmPassword) {
      setError("All fields are required.");
      return;
    }
    if (data.password !== data.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.message || "Signup failed. Try again.");
        return;
      }

      if (result.user) {
        localStorage.setItem("user", JSON.stringify(result.user));
      } else {
        localStorage.setItem("user", JSON.stringify({ email: data.email }));
      }

      console.log("User saved to localStorage:", localStorage.getItem("user"));

      alert("Signup successful! Redirecting to login...");
      navigate("/login");
    } catch (error) {
      console.error("Signup error:", error);
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <>
    <Header />
    <AuthPage>
      <div className="w-full max-w-md mx-auto p-8 bg-gray-900 rounded-3xl shadow-lg text-sm">

        {/* Tabs */}
        <div className="flex items-center justify-center mb-8">
          <Link
            to="/signup"
            className="w-1/2 py-3 text-center text-white font-semibold border-b-2 border-yellow-400 transition hover:text-yellow-400"
          >
            Signup
          </Link>
          <Link
            to="/login"
            className="w-1/2 py-3 text-center text-gray-400 hover:text-white transition"
          >
            Login
          </Link>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-yellow-400 mb-2">Sign Up</h1>
        <p className="text-center text-sm text-gray-400 mb-6">
          Create an account to continue. Already have one?{" "}
          <Link to="/login" className="text-yellow-400 font-semibold hover:underline">
            Log in
          </Link>
        </p>

        {/* Error Message */}
        {error && <div className="bg-red-600/20 text-red-400 p-3 rounded-lg mb-5 text-center text-sm">{error}</div>}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Full Name */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">Full Name</label>
            <div className="relative">
              <FaUser className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                name="name"
                value={data.name}
                onChange={handleOnChange}
                placeholder="Enter your name"
                className="w-full h-12 pl-10 pr-4 bg-gray-800 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 border border-gray-600"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">Email Address</label>
            <div className="relative">
              <CiMail className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="email"
                name="email"
                value={data.email}
                onChange={handleOnChange}
                placeholder="example@domain.com"
                className="w-full h-12 pl-10 pr-4 bg-gray-800 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 border border-gray-600"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">Password</label>
            <div className="relative">
              <TbLockPassword className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={data.password}
                onChange={handleOnChange}
                placeholder="Password"
                className="w-full h-12 pl-10 pr-10 bg-gray-800 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 border border-gray-600"
                required
              />
              <span
                className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </span>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">Confirm Password</label>
            <div className="relative">
              <TbLockPassword className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                value={data.confirmPassword}
                onChange={handleOnChange}
                placeholder="Confirm Password"
                className="w-full h-12 pl-10 pr-10 bg-gray-800 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 border border-gray-600"
                required
              />
              <span
                className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </span>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-indigo-700 transition duration-300 ease-in-out"
          >
            Sign Up
          </button>
        </form>

        {/* Already have an account */}
        <p className="text-center text-sm text-gray-400 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-yellow-400 font-semibold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </AuthPage>
    </>
  );
}

export default Signup;
