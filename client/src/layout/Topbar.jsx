import React from "react";

const Topbar = () => {
  return (
    <div className="bg-white shadow p-4 flex justify-between items-center sticky top-0 z-50">
      {/* Left placeholder to help center the title */}
      <div className="w-1/3"></div>

      {/* Centered Title */}
      <h1 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-pink-500 to-yellow-400 text-center w-1/3">
        YojanaSetu - Schemes ka Bridge
      </h1>

      {/* Right Welcome */}
      <div className="text-gray-600 text-right w-1/3">
        Welcome 👋
      </div>
    </div>
  );
};

export default Topbar;
