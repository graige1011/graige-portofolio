import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getProject,
  deleteProject,
} from "../api/projectsApi";

function ProjectDetail({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const canEdit =
    user?.roles?.includes("Editor") ||
    user?.roles?.includes("Admin");

  useEffect(() => {
    let cancelled = false;

    async function loadProject() {
      setLoading(true);
      setError("");

      try {
        const data = await getProject(id);

        if (!cancelled) {
          setProject(data);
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

    loadProject();

    return () => {
      cancelled = true;
    };
  }, [id]);

  async function handleDelete() {
    const confirmed = window.confirm(
      "Weet je zeker dat je dit project wilt verwijderen?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteProject(id);
      navigate("/projects");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return <p>Project laden...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!project) {
    return <p>Project niet gevonden.</p>;
  }

  return (
    <div>
      <h1>{project.title}</h1>

      <p>{project.description}</p>
      <p>Categorie: {project.category}</p>

      <a
        href={project.gitHubUrl}
        target="_blank"
        rel="noreferrer"
      >
        GitHub
      </a>

      {canEdit && (
        <div>
          <br />
          <br />

          <Link to={`/edit-project/${project.id}`}>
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

export default ProjectDetail;