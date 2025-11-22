import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 px-4 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-brand-600 rounded-lg flex items-center justify-center text-white font-bold">
          <i className="fa-solid fa-sparkles"></i>
        </div>
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-brand-900">
          Sparkle
        </h1>
      </div>
      <div className="flex items-center gap-3">
         <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600">
            <i className="fa-regular fa-bell"></i>
         </button>
         <div className="w-8 h-8 rounded-full bg-brand-100 border-2 border-white overflow-hidden">
            <img src="https://picsum.photos/100/100?random=user" alt="User" />
         </div>
      </div>
    </nav>
  );
};