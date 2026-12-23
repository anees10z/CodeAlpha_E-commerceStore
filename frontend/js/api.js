
const API_BASE_URL = "https://scaling-yodel-v64qv9q4g67cwwpp-5000.app.github.dev/api";

async function apiRequest(endpoint) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}
