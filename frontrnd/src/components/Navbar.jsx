import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-4 shadow-md">
      <div className="flex justify-between items-center max-w-6xl mx-auto text-white">
        <h1 className="text-xl font-bold">My WebApp</h1>
        <div className="space-x-4">
          <Link to="/dashboard" className="hover:text-yellow-300">Dashboard</Link>
          <Link to="/login" className="hover:text-yellow-300">Login</Link>
          <Link to="/signup" className="hover:text-yellow-300">Signup</Link>
        </div>
      </div>
    </nav>
  );
}
