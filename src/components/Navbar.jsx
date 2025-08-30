import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-yellow-500 p-4 shadow-md sm:px-20  ">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-white text-2xl font-bold">User Manager</h1>

        <div className="hidden sm:flex gap-4">
          <Link to="/" className="text-white hover:underline">Home</Link>
          <Link to="/about" className="text-white hover:underline">About</Link>
        </div>

        <button
          className="sm:hidden text-white text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {isOpen && (
        <div className="sm:hidden mt-2 flex flex-col gap-2">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="text-white hover:underline"
          >
            Home
          </Link>
          <Link
            to="/about"
            onClick={() => setIsOpen(false)}
            className="text-white hover:underline"
          >
            About
          </Link>
        </div>
      )}
    </nav>
  );
}


