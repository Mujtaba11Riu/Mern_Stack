// src/components/BlogCard.jsx
import { Link } from 'react-router-dom';

function BlogCard({ post }) {
  return (
    <Link to={`/post/${post.id}`} style={{ textDecoration: 'none' }}>
      <div className="post-card">
        <div className="post-category">{post.category.toUpperCase()}
          
        </div>
        <h4>{post.title}</h4>
        <p>{post.excerpt}</p>
        <div className="post-link">Read More →</div>
      </div>
    </Link>
  );
}

export default BlogCard;