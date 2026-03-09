import React, { useContext, useState } from "react";
import { userContext } from "../../context/AuthContext";

const Login = ({ HandleLogin, login }) => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    HandleLogin(email,password);
    setEmail("");
    setPassword("");
    const data = JSON.parse(localStorage.getItem('loggedInUser'))
    window.location.reload();
  };

  return (
    <div className="h-full w-full flex justify-center items-center bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-[-80px] left-[-80px] w-72 h-72 bg-blue-600 rounded-full opacity-20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-80px] right-[-80px] w-72 h-72 bg-purple-600 rounded-full opacity-20 blur-3xl pointer-events-none" />

      {/* Card */}
      <div className="relative z-10 w-[420px] bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl p-10 flex flex-col items-center">
        {/* Logo / Icon */}
        <div className="mb-2 flex items-center justify-center w-16 h-16 rounded-full bg-purple-600 shadow-lg shadow-blue-500/40">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>

        <h1 className="text-white text-3xl font-bold mt-3 tracking-tight">Welcome Back</h1>
        <p className="text-slate-400 text-sm mt-1 mb-8">Sign in to your Dashboard Portal</p>

        <form onSubmit={(e) => submitHandler(e)} className="w-full flex flex-col gap-4">
          {/* Email Field */}
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </span>
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              type="email"
              placeholder="Enter your email"
              className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 text-base focus:outline-none focus:border-blue-400 focus:bg-white/15 transition-all duration-200"
              required
            />
          </div>

          {/* Password Field */}
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </span>
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              type="password"
              placeholder="Password"
              className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 text-base focus:outline-none focus:border-blue-400 focus:bg-white/15 transition-all duration-200"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full mt-2 py-3 bg-purple-500 hover:bg-purple-600 active:scale-95 transition-all duration-200 rounded-xl text-white font-semibold text-base tracking-wide shadow-lg shadow-blue-500/30 cursor-pointer">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
