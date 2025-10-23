'use client';

import React from 'react';
import { LuSearch, LuBell, LuUser } from 'react-icons/lu';

export default function Header() {
  return (
    <header
      className="flex h-16 items-center justify-between
                 rounded-2xl border border-gray-100 bg-white px-6 shadow-md backdrop-blur-sm
                 lg:mx-3" // changed from mr-3 to mx-3 for equal spacing both sides
    >
      {/* Left Section: Search */}
      <div className="hidden lg:flex flex-1 max-w-sm">
        <form className="w-full">
          <div className="relative">
            <LuSearch
              className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500"
            />
            <input
              type="search"
              placeholder="Search anything..."
              className="w-full rounded-full bg-gray-100 pl-10 pr-4 py-2 text-sm text-gray-900
                         placeholder-gray-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200"
            />
          </div>
        </form>
      </div>

      {/* Mobile Title */}
      <div className="flex-1 lg:hidden text-center">
        <h1 className="text-lg font-semibold text-gray-800">Dashboard</h1>
      </div>

      {/* Right Section: Icons */}
      <div className="flex items-center gap-2 lg:gap-3">
        {/* Notification Button */}
        <button
          className="relative inline-flex items-center justify-center h-10 w-10 rounded-full
                     bg-gray-50 text-gray-600 hover:bg-blue-50 hover:text-blue-600
                     transition-all duration-200"
        >
          <LuBell className="h-5 w-5" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500"></span>
          <span className="sr-only">Notifications</span>
        </button>

        {/* User Menu Button */}
        <button
          className="inline-flex items-center justify-center h-10 w-10 rounded-full
                     bg-gray-50 text-gray-600 hover:bg-blue-50 hover:text-blue-600
                     transition-all duration-200"
        >
          <LuUser className="h-6 w-6" />
          <span className="sr-only">User menu</span>
        </button>
      </div>
    </header>
  );
}
