import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getProject,
  updateProject,
} from "../api/projectsApi";

function EditProject() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [gitHubUrl, setGitHubUrl] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadProject() {
      const project = await getProject(id);

      if (!project) {
        setMessage("Project niet gevonden.");
        return;
      }

      setTitle(project.title);
      setDescription(project.description);
      setCategory(project.category);
      setGitHubUrl(project.gitHubUrl);

      if (project.date) {
        setDate(project.date.substring(0, 10));
      }
    }

    loadProject();
  }, [id]);

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      await updateProject(id, {
        title,
        description,
        category,
        gitHubUrl,
        date,
      });

      navigate(`/projects/${id}`);
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <div>
      <h1>Project wijzigen</h1>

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
          Wijzigingen opslaan
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default EditProject;