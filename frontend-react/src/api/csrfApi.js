const API_BASE_URL =
  "https://graige-portfolio-api.graywater-ca9741cc.francecentral.azurecontainerapps.io";

export async function getCsrfToken() {
  const response = await fetch(
    `${API_BASE_URL}/api/antiforgery/token`,
    {
      method: "GET",
      credentials: "include",
    }
  );

  if (!response.ok) {
    throw new Error("CSRF-token kon niet worden geladen.");
  }

  const data = await response.json();

  return data.token;
}