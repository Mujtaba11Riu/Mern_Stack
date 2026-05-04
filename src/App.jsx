import './styles/blog.css';
import { Routes, Route } from 'react-router-dom';
import BlogListPage from './pages/BlogListPage';
import BlogPostPage from './pages/BlogPostPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<BlogListPage />} />
      <Route path="/blogs" element={<BlogListPage />} />
      <Route path="/post/:id" element={<BlogPostPage />} />
    </Routes>
  );
}

export default App;