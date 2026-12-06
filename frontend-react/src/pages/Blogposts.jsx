import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBlogposts } from "../api/blogpostsApi";

function Blogposts({ user }) {
  const [blogposts, setBlogposts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const canEdit =
    user?.roles?.includes("Editor") ||
    user?.roles?.includes("Admin");

  useEffect(() => {
    async function loadBlogposts() {
      try {
        const data = await getBlogposts();
        setBlogposts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadBlogposts();
  }, []);

  if (loading) {
    return <p>Blogposts laden...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1>Blogposts</h1>

      {canEdit && (
        <Link to="/new-blogpost">
  <button>Nieuwe blogpost</button>
</Link>
      )}

      {blogposts.length === 0 ? (
        <p>Er zijn nog geen blogposts.</p>
      ) : (
        blogposts.map((blogpost) => (
          <article key={blogpost.id}>
            <h2>{blogpost.title}</h2>

            <Link to={`/blogposts/${blogpost.id}`}>
              Bekijk blogpost
            </Link>
          </article>
        ))
      )}
    </div>
  );
}

export default Blogposts;