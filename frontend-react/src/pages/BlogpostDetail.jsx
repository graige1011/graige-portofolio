import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getBlogpost,
  deleteBlogpost,
} from "../api/blogpostsApi";

function BlogpostDetail({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blogpost, setBlogpost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const canEdit =
    user?.roles?.includes("Editor") ||
    user?.roles?.includes("Admin");

  useEffect(() => {
    let cancelled = false;

    async function loadBlogpost() {
      setLoading(true);
      setError("");

      try {
        const data = await getBlogpost(id);

        if (!cancelled) {
          setBlogpost(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadBlogpost();

    return () => {
      cancelled = true;
    };
  }, [id]);

  async function handleDelete() {
    const confirmed = window.confirm(
      "Weet je zeker dat je deze blogpost wilt verwijderen?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteBlogpost(id);
      navigate("/blogposts");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return <p>Blogpost laden...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!blogpost) {
    return <p>Blogpost niet gevonden.</p>;
  }

  return (
    <div>
      <h1>{blogpost.title}</h1>

      <p>{blogpost.content}</p>

      <p>
        Publicatiedatum:{" "}
        {new Date(blogpost.publicationDate).toLocaleDateString()}
      </p>

      {canEdit && (
        <div>
          <Link to={`/edit-blogpost/${blogpost.id}`}>
            <button>Wijzigen</button>
          </Link>

          {" "}

          <button onClick={handleDelete}>
            Verwijderen
          </button>
        </div>
      )}
    </div>
  );
}

export default BlogpostDetail;