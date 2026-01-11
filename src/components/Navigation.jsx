import React from 'react';
import { Home, BookOpen, PenTool } from 'lucide-react';

export default function Navigation({ currentPage, setCurrentPage }) {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-purple-600" />
            <h1 className="text-2xl font-bold text-gray-800">InkHaven</h1>
          </div>
          <div className="flex gap-6">
            <button
              onClick={() => setCurrentPage('home')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                currentPage === 'home' ? 'bg-purple-600 text-white' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Home className="w-5 h-5" />
              Home
            </button>
            <button
              onClick={() => setCurrentPage('blog')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                currentPage === 'blog' ? 'bg-purple-600 text-white' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <BookOpen className="w-5 h-5" />
              Blog
            </button>
            <button
              onClick={() => setCurrentPage('create')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                currentPage === 'create' ? 'bg-purple-600 text-white' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <PenTool className="w-5 h-5" />
              Write
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}