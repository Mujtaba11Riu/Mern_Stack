import { useState } from 'react';
import { Link } from 'react-router-dom';
import { posts } from '../data/posts';
import Tabs from '../components/Tabs';
import BlogCard from '../components/BlogCard';

function BlogListPage() {
  const [filter, setFilter] = useState('all');

  const filteredPosts = filter === 'all' ? posts : posts.filter(post => post.category === filter);
  const pinnedPost = posts.find(post => post.pinned === true);

  return (
    <div className="container">
      <div className="blog-header">
        <h1><i className="fas fa-blog"></i> Welcome to My Blog</h1>
        <p>Cybersecurity insights, labs, and CTF writeups</p>
        <Link to="/" className="back-home"><i className="fas fa-arrow-left"></i> Back to Portfolio</Link>
      </div>

      {pinnedPost && (
        <div className="pinned-card">
          <div className="pinned-badge"><i className="fas fa-thumbtack"></i> Pinned</div>
          <h3>{pinnedPost.title}</h3>
          <p>{pinnedPost.excerpt}</p>
          <Link to={`/post/${pinnedPost.id}`} className="read-more">Read Full Blog →</Link>
        </div>
      )}

      <Tabs currentFilter={filter} onFilterChange={setFilter} />

      <div className="posts-grid">
        {filteredPosts.map(post => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>

      <div className="footer">
        <i className="fas fa-laptop-code"></i> Syed Mujtaba Zaidi – Ethical Hacking & Cybersecurity
      </div>
    </div>
  );
}

export default BlogListPage;