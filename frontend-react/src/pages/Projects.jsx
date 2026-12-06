import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProjects } from "../api/projectsApi";

function Projects({ user }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const canEdit =
    user?.roles?.includes("Editor") ||
    user?.roles?.includes("Admin");

  useEffect(() => {
    async function loadProjects() {
      try {
        const data = await getProjects();
        setProjects(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadProjects();
  }, []);

  if (loading) {
    return <p>Projects laden...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1>Projects</h1>

      {canEdit && (
        <Link to="/new-project">
  <button>Nieuw project</button>
</Link>
      )}

      {projects.length === 0 ? (
        <p>Er zijn nog geen projecten.</p>
      ) : (
        projects.map((project) => (
          <article key={project.id}>
            <h2>{project.title}</h2>
            <p>{project.description}</p>

            <Link to={`/projects/${project.id}`}>
              Bekijk project
            </Link>
          </article>
        ))
      )}
    </div>
  );
}

export default Projects;