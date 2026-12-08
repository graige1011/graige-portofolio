export async function getProjects() {
  const response = await fetch("http://localhost:8080/api/Projects");

  if (!response.ok) {
    throw new Error("Projects konden niet worden geladen.");
  }

  return response.json();
}

export async function getProject(id) {
  const response = await fetch(
    `http://localhost:8080/api/Projects/${id}`
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Project kon niet worden geladen.");
  }

  return response.json();
}

export async function createProject(project) {
  const response = await fetch("http://localhost:8080/api/Projects", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(project),
  });

  if (response.status === 401) {
    throw new Error("Je moet ingelogd zijn.");
  }

  if (response.status === 403) {
    throw new Error("Je hebt geen rechten om projecten toe te voegen.");
  }

  if (!response.ok) {
    throw new Error("Project toevoegen mislukt.");
  }

  return response.json();
}
export async function updateProject(id, project) {
  const response = await fetch(
    `http://localhost:8080/api/Projects/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(project),
    }
  );

  if (response.status === 401) {
    throw new Error("Je moet ingelogd zijn.");
  }

  if (response.status === 403) {
    throw new Error("Je hebt geen rechten om projecten te wijzigen.");
  }

  if (response.status === 404) {
    throw new Error("Project niet gevonden.");
  }

  if (!response.ok) {
    throw new Error("Project wijzigen mislukt.");
  }
}

export async function deleteProject(id) {
  const response = await fetch(
    `http://localhost:8080/api/Projects/${id}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );

  if (response.status === 401) {
    throw new Error("Je moet ingelogd zijn.");
  }

  if (response.status === 403) {
    throw new Error("Je hebt geen rechten om projecten te verwijderen.");
  }

  if (response.status === 404) {
    throw new Error("Project niet gevonden.");
  }

  if (!response.ok) {
    throw new Error("Project verwijderen mislukt.");
  }
}