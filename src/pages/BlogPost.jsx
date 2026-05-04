import { useParams } from 'react-router-dom';

// Example blog content
const blogData = {
  1: { title: "Mera pehla blog", content: "Ye mera pehla blog post hai. React ka istemal kar ke likha." },
  2: { title: "React seekhna", content: "React components, state, props aur routing seekh rahe hain." },
  3: { title: "Vite vs Create React App", content: "Vite fast hai, CRA slow. Ab Vite use karte hain." },
};

function BlogPost() {
  const { id } = useParams();
  const post = blogData[id];

  if (!post) {
    return <h2>Blog not found</h2>;
  }

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}
export default BlogPost;