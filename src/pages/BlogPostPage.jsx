import { useParams, Link } from 'react-router-dom';
import { posts } from '../data/posts';

function BlogPostPage() {
  const { id } = useParams();
  const post = posts.find(p => p.id === id);

  if (!post) {
    return (
      <div className="container">
        <h2>Post not found</h2>
        <Link to="/blogs">← Back to all blogs</Link>
      </div>
    );
  }

  return (
    <div className="container post-container">
      <Link to="/blogs" className="back-to-blog">
        <i className="fas fa-arrow-left"></i> Back to all blogs
      </Link>
      <article>
        <div className="article-header">
          <div className="tag-row">
            <span className="tag">{post.category}</span>
          </div>
          <h1>{post.title}</h1>
          <div className="article-meta">
            <span><i className="far fa-calendar-alt"></i> {post.date}</span>
            <span><i className="fas fa-user-astronaut"></i> Syed Mujtaba Zaidi</span>
          </div>
        </div>
        <div className="blog-content" dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>
      <div className="footer">
        <p><i className="fas fa-code"></i> Syed Mujtaba Zaidi – Ethical Hacking & Cybersecurity</p>
      </div>
    </div>
  );
}

export default BlogPostPage;