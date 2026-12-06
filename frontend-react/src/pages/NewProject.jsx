import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProject } from "../api/projectsApi";

function NewProject() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [gitHubUrl, setGitHubUrl] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    try {
      await createProject({
        title,
        description,
        category,
        gitHubUrl,
        date,
      });

      setMessage("Project succesvol toegevoegd.");

      navigate("/projects");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <div>
      <h1>Nieuw project</h1>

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
          <label>Beschrijving</label>
          <br />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Categorie</label>
          <br />
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          />
        </div>

        <div>
          <label>GitHub URL</label>
          <br />
          <input
            value={gitHubUrl}
            onChange={(e) => setGitHubUrl(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Datum</label>
          <br />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <button type="submit">
          Project toevoegen
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default NewProject;