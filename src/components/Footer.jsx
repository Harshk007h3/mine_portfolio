import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-white/5 bg-dark-bg text-center text-xs text-gray-500 font-mono">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          &copy; {currentYear} Harsh Khatri. All rights reserved.
        </div>
        <div className="flex items-center gap-1">
          <span>Made with</span>
          <span className="text-red-500 animate-pulse">❤️</span>
          <span>by Harsh Khatri</span>
        </div>
      </div>
    </footer>
  );
}
