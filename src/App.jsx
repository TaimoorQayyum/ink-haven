import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import HomePage from './components/HomePage';
import BlogPage from './components/BlogPage';
import CreatePage from './components/CreatePage';
import { Heart } from 'lucide-react';

export default function App() {
  // HOOK 1: useState - Managing blog posts
  const [posts, setPosts] = useState([]);
  
  // HOOK 2: useState - Managing form inputs
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    content: ''
  });
  
  // HOOK 3: useState - Managing edit mode and current page
  const [editingId, setEditingId] = useState(null);
  const [currentPage, setCurrentPage] = useState('home');

  // HOOK 4: useEffect - Load posts from localStorage on mount
  useEffect(() => {
    const savedPosts = localStorage.getItem('blogPosts');
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      // Add sample posts if none exist
      const samplePosts = [
        {
          id: 1,
          title: "Welcome to InkHaven",
          author: "Admin",
          content: "Welcome to InkHaven, your creative blogging space! This is a simple yet powerful platform where you can share your thoughts, stories, and ideas with the world. Start writing your first post today!",
          createdAt: new Date().toISOString()
        },
        {
          id: 2,
          title: "The Art of Writing",
          author: "Sarah Johnson",
          content: "Writing is not just about putting words on paper. It's about expressing emotions, sharing experiences, and connecting with others. Every story matters, and every voice deserves to be heard.",
          createdAt: new Date(Date.now() - 86400000).toISOString()
        }
      ];
      setPosts(samplePosts);
    }
  }, []);

  // HOOK 5: useEffect - Save to localStorage whenever posts change
  useEffect(() => {
    if (posts.length > 0) {
      localStorage.setItem('blogPosts', JSON.stringify(posts));
    }
  }, [posts]);

  // CREATE - Add new post
  const handleSubmit = () => {
    if (!formData.title || !formData.author || !formData.content) {
      alert('Please fill all fields!');
      return;
    }

    if (editingId) {
      // UPDATE - Update existing post
      setPosts(posts.map(post => 
        post.id === editingId 
          ? { ...post, ...formData, updatedAt: new Date().toISOString() }
          : post
      ));
      setEditingId(null);
    } else {
      // CREATE - Add new post
      const newPost = {
        id: Date.now(),
        ...formData,
        createdAt: new Date().toISOString()
      };
      setPosts([newPost, ...posts]);
    }

    setFormData({ title: '', author: '', content: '' });
    setCurrentPage('blog');
  };

  // UPDATE - Edit post
  const handleEdit = (post) => {
    setFormData({
      title: post.title,
      author: post.author,
      content: post.content
    });
    setEditingId(post.id);
    setCurrentPage('create');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // DELETE - Remove post
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      setPosts(posts.filter(post => post.id !== id));
    }
  };

  const handleCancel = () => {
    setFormData({ title: '', author: '', content: '' });
    setEditingId(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      {currentPage === 'home' && (
        <HomePage posts={posts} setCurrentPage={setCurrentPage} />
      )}
      {currentPage === 'blog' && (
        <BlogPage 
          posts={posts} 
          handleEdit={handleEdit} 
          handleDelete={handleDelete}
          setCurrentPage={setCurrentPage}
        />
      )}
      {currentPage === 'create' && (
        <CreatePage 
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          handleCancel={handleCancel}
          editingId={editingId}
        />
      )}

      {/* Footer */}
      <footer className="bg-white mt-12 py-6 text-center text-gray-600 shadow-inner">
        <p className="flex items-center justify-center gap-2">
          Made with <Heart className="w-4 h-4 text-red-500" /> InkHaven Blog © 2025
        </p>
      </footer>
    </div>
  );
}