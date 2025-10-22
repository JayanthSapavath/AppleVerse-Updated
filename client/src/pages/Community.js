import React, { useState, useEffect } from "react";
import "../styles/Community.css";

export default function Community() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({ title: "", content: "", author: "" });

  // Sample community posts (in a real app, this would come from a database)
  const samplePosts = [
    {
      id: 1,
      title: "Best Apple Varieties for Cold Climate",
      content: "I've been growing apples in Minnesota for 20 years. Here are my top recommendations for cold-hardy varieties...",
      author: "John Smith",
      date: "2024-01-15",
      likes: 24,
      comments: 8
    },
    {
      id: 2,
      title: "Organic Pest Control Methods",
      content: "Has anyone tried using beneficial insects for apple pest control? I'm looking for organic alternatives to chemical sprays.",
      author: "Sarah Johnson",
      date: "2024-01-14",
      likes: 18,
      comments: 12
    },
    {
      id: 3,
      title: "Pruning Techniques for Young Trees",
      content: "Just planted my first apple trees last spring. Any tips on proper pruning techniques for 2-year-old trees?",
      author: "Mike Chen",
      date: "2024-01-13",
      likes: 15,
      comments: 6
    },
    {
      id: 4,
      title: "Apple Cider Making Workshop",
      content: "Hosting a community workshop on traditional apple cider making next weekend. All skill levels welcome!",
      author: "Emma Davis",
      date: "2024-01-12",
      likes: 32,
      comments: 15
    }
  ];

  useEffect(() => {
    setPosts(samplePosts);
  }, []);

  const handleSubmitPost = (e) => {
    e.preventDefault();
    if (newPost.title && newPost.content && newPost.author) {
      const post = {
        id: posts.length + 1,
        ...newPost,
        date: new Date().toISOString().split('T')[0],
        likes: 0,
        comments: 0
      };
      setPosts([post, ...posts]);
      setNewPost({ title: "", content: "", author: "" });
    }
  };

  return (
    <div className="community-container">
      {/* Header */}
      <section className="community-header">
        <div className="container">
          <h1 className="community-title">🍏 AppleVerse Community</h1>
          <p className="community-subtitle">
            Connect with apple enthusiasts, share your experiences, and learn from fellow growers and researchers.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container community-main">
        <div className="community-layout">
          {/* Left Sidebar */}
          <div className="community-sidebar">
            <div className="sidebar-section">
              <h3>📊 Community Stats</h3>
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-number">1,247</span>
                  <span className="stat-label">Members</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">3,891</span>
                  <span className="stat-label">Posts</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">15,632</span>
                  <span className="stat-label">Comments</span>
                </div>
              </div>
            </div>

            <div className="sidebar-section">
              <h3>🏆 Top Contributors</h3>
              <div className="contributors-list">
                <div className="contributor">
                  <span className="contributor-name">John Smith</span>
                  <span className="contributor-posts">127 posts</span>
                </div>
                <div className="contributor">
                  <span className="contributor-name">Sarah Johnson</span>
                  <span className="contributor-posts">98 posts</span>
                </div>
                <div className="contributor">
                  <span className="contributor-name">Mike Chen</span>
                  <span className="contributor-posts">76 posts</span>
                </div>
              </div>
            </div>

            <div className="sidebar-section">
              <h3>📋 Categories</h3>
              <div className="categories-list">
                <div className="category">🌱 Growing Tips</div>
                <div className="category">🍎 Variety Reviews</div>
                <div className="category">🔬 Research</div>
                <div className="category">🛠️ Tools & Equipment</div>
                <div className="category">📚 Resources</div>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="community-content">
            {/* Create New Post */}
            <div className="create-post-section">
              <h2>✍️ Share Your Experience</h2>
              <form onSubmit={handleSubmitPost} className="post-form">
                <div className="form-group">
                  <input
                    type="text"
                    placeholder="Post title..."
                    value={newPost.title}
                    onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    placeholder="Your name..."
                    value={newPost.author}
                    onChange={(e) => setNewPost({...newPost, author: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <textarea
                    placeholder="Share your thoughts, questions, or experiences..."
                    value={newPost.content}
                    onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                    rows="4"
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn-primary">Post to Community</button>
              </form>
            </div>

            {/* Community Posts */}
            <div className="posts-section">
              <h2>💬 Recent Discussions</h2>
              <div className="posts-list">
                {posts.map((post) => (
                  <div key={post.id} className="post-card">
                    <div className="post-header">
                      <h3 className="post-title">{post.title}</h3>
                      <span className="post-date">{post.date}</span>
                    </div>
                    <div className="post-content">{post.content}</div>
                    <div className="post-footer">
                      <div className="post-author">👤 {post.author}</div>
                      <div className="post-actions">
                        <span className="action">👍 {post.likes}</span>
                        <span className="action">💬 {post.comments}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
