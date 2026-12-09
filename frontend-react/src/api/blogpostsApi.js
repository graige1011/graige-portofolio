import { getCsrfToken } from "./csrfApi";

const API_URL =
  "https://graige-portfolio-api.graywater-ca9741cc.francecentral.azurecontainerapps.io/api/Blogposts";

export async function getBlogposts() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Blogposts konden niet worden geladen.");
  }

  return response.json();
}

export async function getBlogpost(id) {
  const response = await fetch(`${API_URL}/${id}`);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Blogpost kon niet worden geladen.");
  }

  return response.json();
}

export async function createBlogpost(blogpost) {
  const csrfToken = await getCsrfToken();

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-CSRF-TOKEN": csrfToken,
    },
    credentials: "include",
    body: JSON.stringify(blogpost),
  });

  if (response.status === 401) {
    throw new Error("Je moet ingelogd zijn.");
  }

  if (response.status === 403) {
    throw new Error("Je hebt geen rechten om blogposts toe te voegen.");
  }

  if (!response.ok) {
    throw new Error("Blogpost toevoegen mislukt.");
  }

  return response.json();
}

export async function updateBlogpost(id, blogpost) {
  const csrfToken = await getCsrfToken();

  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "X-CSRF-TOKEN": csrfToken,
    },
    credentials: "include",
    body: JSON.stringify(blogpost),
  });

  if (response.status === 401) {
    throw new Error("Je moet ingelogd zijn.");
  }

  if (response.status === 403) {
    throw new Error("Je hebt geen rechten om blogposts te wijzigen.");
  }

  if (response.status === 404) {
    throw new Error("Blogpost niet gevonden.");
  }

  if (!response.ok) {
    throw new Error("Blogpost wijzigen mislukt.");
  }
}

export async function deleteBlogpost(id) {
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
    throw new Error("Je hebt geen rechten om blogposts te verwijderen.");
  }

  if (response.status === 404) {
    throw new Error("Blogpost niet gevonden.");
  }

  if (!response.ok) {
    throw new Error("Blogpost verwijderen mislukt.");
  }
}