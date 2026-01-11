import React from 'react';
import { Pencil } from 'lucide-react';

export default function CreatePage({ formData, setFormData, handleSubmit, handleCancel, editingId }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Pencil className="w-8 h-8 text-purple-600" />
          {editingId ? 'Edit Post' : 'Create New Post'}
        </h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-gray-700 font-semibold mb-2 text-lg">
              Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-lg"
              placeholder="Enter your blog title..."
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2 text-lg">
              Author Name
            </label>
            <input
              type="text"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-lg"
              placeholder="Your name..."
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2 text-lg">
              Content
            </label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 h-64 text-lg"
              placeholder="Write your blog content here..."
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              onClick={handleSubmit}
              className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors font-bold text-lg"
            >
              {editingId ? 'Update Post' : 'Publish Post'}
            </button>
            {editingId && (
              <button
                onClick={handleCancel}
                className="bg-gray-400 text-white px-8 py-3 rounded-lg hover:bg-gray-500 transition-colors font-bold text-lg"
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}