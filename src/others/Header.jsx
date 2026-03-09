import React from "react";

const Header = ({ data, logout }) => {

  const logoutkaro = () => {
    localStorage.removeItem('loggedInUser')
    logout(null) // without reload logoutkaro.
    // window.location.reload()
  }

  return (data &&
    <div className="w-full py-5 flex justify-between items-center px-8
                    bg-gray-200 backdrop-blur-sm border-b-2 border-gray-300
                    shadow-lg sticky top-0 z-50">

      {/* Left — Greeting */}
      <div className="flex items-center gap-3">
        {/* Avatar circle with first letter */}
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-pink-500
                        flex items-center justify-center text-black font-bold text-2xl shadow-md">
          👦🏻</div>
        <div className="leading-tight">
          <p className="text-black/50 text-xs font-medium tracking-wide uppercase">Welcome back</p>
          <p className="text-black font-semibold text-base capitalize">
            {(data.email).split('@')[0]} 👋
          </p>
        </div>
      </div>

      {/* Center — Dashboard Badge */}
      <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm">
        <span className="text-lg">
          {data?.email.includes("admin") ? "🛡️" : "💼"}
        </span>
        <span className="text-base font-bold tracking-wide bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">
          {data?.email.includes("admin") ? "Admin" : "Employee"} Dashboard
        </span>
      </div>

      {/* Right — Logout */}
      <button
        onClick={logoutkaro}
        className="flex items-center gap-2 hover:bg-red-500/20 bg-red-500/40
                   border border-red-400/40 text-black
                   text-sm font-semibold px-4 py-2 rounded-xl cursor-pointer
                   transition-all duration-200 hover:scale-105 active:scale-95">
        <span>♨️</span>Log Out
      </button>
    </div>
  );
};

export default Header;
