import { getCsrfToken } from "./csrfApi";

const API_URL =
  "https://graige-portfolio-api.graywater-ca9741cc.francecentral.azurecontainerapps.io/api/Projects";

export async function getProjects() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Projects konden niet worden geladen.");
  }

  return response.json();
}

export async function getProject(id) {
  const response = await fetch(`${API_URL}/${id}`);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Project kon niet worden geladen.");
  }

  return response.json();
}

export async function createProject(project) {
  const csrfToken = await getCsrfToken();

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-CSRF-TOKEN": csrfToken,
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
  const csrfToken = await getCsrfToken();

  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "X-CSRF-TOKEN": csrfToken,
    },
    credentials: "include",
    body: JSON.stringify(project),
  });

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
  const csrfToken = await getCsrfToken();

  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      "X-CSRF-TOKEN": csrfToken,
    },
    credentials: "include",
  });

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