import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getBlogpost,
  updateBlogpost,
} from "../api/blogpostsApi";

function EditBlogpost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [publicationDate, setPublicationDate] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadBlogpost() {
      try {
        const blogpost = await getBlogpost(id);

        if (!blogpost) {
          setMessage("Blogpost niet gevonden.");
          return;
        }

        setTitle(blogpost.title);
        setContent(blogpost.content);

        if (blogpost.publicationDate) {
          setPublicationDate(
            blogpost.publicationDate.substring(0, 10)
          );
        }
      } catch (error) {
        setMessage(error.message);
      }
    }

    loadBlogpost();
  }, [id]);

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      await updateBlogpost(id, {
        title,
        content,
        publicationDate,
      });

      navigate(`/blogposts/${id}`);
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <div>
      <h1>Blogpost wijzigen</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Titel</label>
          <br />
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Inhoud</label>
          <br />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Publicatiedatum</label>
          <br />
          <input
            type="date"
            value={publicationDate}
            onChange={(e) => setPublicationDate(e.target.value)}
            required
          />
        </div>

        <button type="submit">
          Wijzigingen opslaan
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default EditBlogpost;