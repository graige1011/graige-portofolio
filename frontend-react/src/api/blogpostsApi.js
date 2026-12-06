export async function getBlogposts() {
  const response = await fetch("http://localhost:5249/api/Blogposts");

  if (!response.ok) {
    throw new Error("Blogposts konden niet worden geladen.");
  }

  return response.json();
}

export async function getBlogpost(id) {
  const response = await fetch(
    `http://localhost:5249/api/Blogposts/${id}`
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Blogpost kon niet worden geladen.");
  }

  return response.json();
}
export async function createBlogpost(blogpost) {
  const response = await fetch("http://localhost:5249/api/Blogposts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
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
  const response = await fetch(
    `http://localhost:5249/api/Blogposts/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(blogpost),
    }
  );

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
  const response = await fetch(
    `http://localhost:5249/api/Blogposts/${id}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );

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