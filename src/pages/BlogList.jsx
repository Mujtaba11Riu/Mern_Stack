import { Link } from 'react-router-dom';

const blogs = [
  { id: 1, title: "Mera pehla blog" },
  { id: 2, title: "React seekhna" },
  { id: 3, title: "Vite vs Create React App" },
];

function BlogList() {
  return (
    <div>
      <h2>📄 All Blogs</h2>
      <ul>
        {blogs.map(blog => (
          <li key={blog.id}>
            <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default BlogList;