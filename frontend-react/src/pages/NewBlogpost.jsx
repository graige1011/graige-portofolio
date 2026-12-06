import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createBlogpost } from "../api/blogpostsApi";

function NewBlogpost() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [publicationDate, setPublicationDate] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    try {
      await createBlogpost({
        title,
        content,
        publicationDate,
      });

      setMessage("Blogpost succesvol toegevoegd.");
      navigate("/blogposts");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <div>
      <h1>Nieuwe blogpost</h1>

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
          Blogpost toevoegen
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default NewBlogpost;