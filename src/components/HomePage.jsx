import React from 'react';
import { Pencil, Edit, Heart } from 'lucide-react';

export default function HomePage({ posts, setCurrentPage }) {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Welcome to InkHaven</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Your creative blogging space where stories come to life. Share your thoughts, 
            inspire others, and connect with a community of writers.
          </p>
          <button
            onClick={() => setCurrentPage('create')}
            className="bg-white text-purple-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
          >
            Start Writing
          </button>
        </div>
      </div>

      {/* About Section */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">About InkHaven</h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            InkHaven is a simple and elegant blogging platform designed for writers who want 
            to focus on what matters most - their stories. No distractions, just pure creativity.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Pencil className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Easy Writing</h3>
            <p className="text-gray-600">Simple interface to write and publish your stories instantly</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Edit className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Edit Anytime</h3>
            <p className="text-gray-600">Update and improve your posts whenever inspiration strikes</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-pink-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Share Stories</h3>
            <p className="text-gray-600">Connect with readers and share your unique perspective</p>
          </div>
        </div>
      </div>

      {/* Recent Posts Preview */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Recent Posts</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {posts.slice(0, 4).map((post) => (
              <div key={post.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{post.title}</h3>
                <p className="text-sm text-gray-500 mb-3">
                  By <span className="font-semibold text-purple-600">{post.author}</span>
                </p>
                <p className="text-gray-700 line-clamp-3">{post.content}</p>
                <button
                  onClick={() => setCurrentPage('blog')}
                  className="text-purple-600 font-semibold mt-4 hover:underline"
                >
                  Read more →
                </button>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button
              onClick={() => setCurrentPage('blog')}
              className="bg-purple-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-purple-700 transition-colors"
            >
              View All Posts
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}