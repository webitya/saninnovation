"use client";

import { useState } from "react";
import { FaLock, FaUser, FaSpinner, FaEye, FaEyeSlash } from "react-icons/fa";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        window.location.href = "/admin";
      } else {
        setError(data.error || "Authentication failed. Invalid username or password.");
      }
    } catch (err) {
      console.error(err);
      setError("An unexpected network error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-grid-slate flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white border border-[#E2E8F0] shadow-[0_14px_34px_rgba(10,46,77,0.08)] rounded-lg p-6 sm:p-7">
        <div className="pb-5 mb-5 border-b border-[#E2E8F0] text-center">
          <div className="w-11 h-11 bg-[#EEF5FC] border border-[#E2E8F0] rounded-lg flex items-center justify-center mx-auto mb-3">
            <FaLock size={15} className="text-[#1463B8]" />
          </div>
          <h1 className="text-xl font-extrabold text-[#0A2E4D]">San Innovation Admin</h1>
          <p className="text-[#64748B] mt-1 text-[13px]">
            Sign in to manage leads, Razorpay payments, services, pricing, and blogs.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-[13px] rounded-md p-3 mb-4 leading-relaxed">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[12.5px] font-semibold text-[#0A2E4D] mb-1">
              Username
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]">
                <FaUser size={12} />
              </span>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md pl-9 pr-3 py-2.5 text-[13.5px] text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1463B8]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[12.5px] font-semibold text-[#0A2E4D] mb-1">
              Password
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]">
                <FaLock size={12} />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md pl-9 pr-10 py-2.5 text-[13.5px] text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1463B8]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0A2E4D] cursor-pointer"
              >
                {showPassword ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#F16336] hover:bg-[#D94E24] text-white font-semibold py-2.5 px-6 rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 text-[14px]"
          >
            {loading ? (
              <>
                <FaSpinner className="animate-spin text-sm" /> Authenticating...
              </>
            ) : (
              "Log In"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
