import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CiMail } from "react-icons/ci";
import { TbLockPassword } from "react-icons/tb";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import AuthPage from "./AuthPage";
import Header from "@/components/Header";

const SignupApi = {
  sendOtp: { url: "http://localhost:8000/api/otp/send-otp" },
  verifyOtp: { url: "http://localhost:8000/api/otp/verify-otp" },
  login: { url: "http://localhost:8000/api/auth/login" },
};

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [data, setData] = useState({ email: "", password: "" });
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [passwordVerified, setPasswordVerified] = useState(false);

  const handleOnChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const checkPassword = async () => {
    if (!data.email || !data.password) {
      alert("Please enter a valid email and password");
      return;
    }
    try {
      const response = await fetch(SignupApi.login.url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.email, password: data.password }),
      });
      const result = await response.json();
      if (response.ok) {
        alert("Password verified! Sending OTP...");
        setPasswordVerified(true);
        requestOTP();
      } else {
        alert(result.message || "Invalid credentials.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Network error. Please try again later.");
    }
  };

  const requestOTP = async () => {
    if (!passwordVerified) {
      alert("Please verify your password first.");
      return;
    }
    try {
      const response = await fetch(SignupApi.sendOtp.url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.email }),
      });
      const result = await response.json();
      if (response.ok) {
        alert("OTP sent to your email.");
        setOtpSent(true);
      } else {
        alert(result.message || "User not found. Kindly sign up.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Network error. Please try again later.");
    }
  };

  const verifyOTP = async () => {
    if (!otp) {
      alert("Please enter the OTP.");
      return;
    }
    try {
      const response = await fetch(SignupApi.verifyOtp.url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.email, otp }),
      });
      const result = await response.json();
      if (response.ok) {
        alert("OTP verified successfully! You can now log in.");
        setOtpVerified(true);
      } else {
        alert(result.message || "Invalid OTP. Try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Network error. Please try again later.");
    }
  };

  const handleFinalLogin = async () => {
    if (!otpVerified) {
      alert("Please verify OTP first.");
      return;
    }
    alert("Login successful!");
    const user = {
      email: data.email,
    };
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("isLoggedIn", "true");
    await new Promise((resolve) => setTimeout(resolve, 500));
    window.location.href = "/";
  };

  return (
    <AuthPage>
      <Header/>
      <div className="w-full max-w-md mx-auto p-8 bg-gray-900 rounded-3xl shadow-lg text-sm text-semibolder">
      <div className="flex mb-8 font-semibold text-sm ">
        <Link
          to="/signup"
          className="w-1/2 py-3 text-center text-gray-400 hover:text-yellow-400 transition-all duration-300"
        >
          Signup
        </Link>
        <Link
          to="/login"
          className="w-1/2 py-3 text-center text-yellow-400 border-b-2 border-yellow-400"
        >
          Login
        </Link>
      </div>

      {/* Title */}
      <h1 className="text-4xl font-bold text-center text-yellow-400 mb-2">Welcome Back</h1>
      <p className="text-center text-gray-400 mb-10 text-sm">
        Login with your credentials below.
      </p>

      {/* Form */}
      <div className="space-y-6 bg-gray-900">
        {/* Email */}
        <div>
          <label className="block text-sm text-gray-300 mb-2">Email Address</label>
          <div className="relative">
            <CiMail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="email"
              name="email"
              value={data.email}
              onChange={handleOnChange}
              placeholder="example@email.com"
              className="w-full py-3 pl-12 pr-4 rounded-2xl bg-gray-900 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500  "
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm text-gray-300 mb-2">Password</label>
          <div className="relative">
            <TbLockPassword className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={data.password}
              onChange={handleOnChange}
              placeholder="Enter your password"
              className="w-full py-3 pl-12 pr-12 rounded-2xl bg-gray-900 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 "
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-400 hover:text-yellow-400"
            >
              {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
            </span>
          </div>
        </div>

        {/* Verify Password */}
        <button
          onClick={checkPassword}
         className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-indigo-700 transition duration-300 ease-in-out cursor-pointer"
        >
          Verify Password
        </button>

        {/* OTP Input and Verify */}
        {otpSent && !otpVerified && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-300 mb-2">Enter OTP</label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter the OTP"
                className="w-full py-3 pl-4 rounded-2xl bg-gray-900 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>
            <button
              onClick={verifyOTP}
              className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all duration-300 shadow-md"
            >
              Verify OTP
            </button>
          </div>
        )}

        {/* Final Login */}
        {otpVerified && (
          <button
            onClick={handleFinalLogin}
            className="w-full py-3 rounded-2xl bg-green-500 hover:bg-green-400 text-white font-semibold transition-all duration-300 shadow-md mt-4"
          >
            Login
          </button>
        )}
      </div>
      </div>
    </AuthPage>
  );
}

export default Login;
