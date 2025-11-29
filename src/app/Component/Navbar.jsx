"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <header className="navbar">
      <div className="navbar-inner">

        {/* Logo */}
        <Link href="/" className="logo">
          CSS Casino
        </Link>

        {/* Navigation Links */}
        <div className="flex justify-between items-center gap-4 nav-links">
          <Link
            className="text-2xl border text-gray-500 hover:bg-green-500 px-3 py-1 rounded"
            href="/"
          >
            Home
          </Link>

          <Link
            className="text-2xl border text-gray-500 hover:bg-green-500 px-3 py-1 rounded"
            href="/Casino"
          >
            Casino
          </Link>

          <Link
            className="text-2xl border text-gray-500 hover:bg-green-500 px-3 py-1 rounded"
            href="/live"
          >
            Live
          </Link>

          <Link
            className="text-2xl border text-gray-500 hover:bg-green-500 px-3 py-1 rounded"
            href="/sports"
          >
            Sports
          </Link>
        </div>

        {/* Auth Buttons */}
        <div className="nav-auth flex gap-3">
          <button
            className="btn btn-outline px-4 py-1 border border-gray-400 rounded"
            onClick={() => router.push("/login")}
          >
            Login
          </button>
          <button
            className="btn btn-primary px-4 py-1 bg-green-500 text-white rounded"
            onClick={() => router.push("/register")}
          >
            Register
          </button>
        </div>

      </div>
    </header>
  );
};

export default Navbar;
