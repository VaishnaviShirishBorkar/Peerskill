// components/Navbar.jsx
"use client"
import React from "react";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center px-5 py-3">
      <h1 className="text-2xl font-bold text-indigo-400">SkillSwap</h1>
      <div className="flex gap-4">
        <button className="text-white hover:text-indigo-300">Login</button>
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl shadow-md transition-all duration-200">
          Offer a Skill
        </button>
      </div>
    </div>
  );
}
