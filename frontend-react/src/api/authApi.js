const API_URL =
  "https://graige-portfolio-api.graywater-ca9741cc.francecentral.azurecontainerapps.io/api/Auth";

export async function register(email, password) {
  const response = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({
      email,
      password,
    }),
  });

  const text = await response.text();

  if (!response.ok) {
    throw new Error(text || "Registratie mislukt.");
  }

  return text;
}

export async function login(email, password) {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({
      email,
      password,
    }),
  });

  const text = await response.text();

  if (!response.ok) {
    throw new Error(text || "Inloggen mislukt.");
  }

  return text;
}

export async function logout() {
  const response = await fetch(`${API_URL}/logout`, {
    method: "POST",
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Uitloggen mislukt.");
  }
}

export async function getCurrentUser() {
  const response = await fetch(`${API_URL}/me`, {
    credentials: "include",
  });

  if (response.status === 401) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Gebruiker kon niet worden geladen.");
  }

  return response.json();
}