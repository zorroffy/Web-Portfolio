const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const readToken = () => localStorage.getItem('token');

export async function apiRequest(path, { method = 'GET', body } = {}) {
  const requestHeaders = { 'Content-Type': 'application/json' };
  const savedToken = readToken();
  if (savedToken) requestHeaders.Authorization = `Bearer ${savedToken}`;

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method,
      headers: requestHeaders,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("can't connect to the server. Try again later.");
  }

  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message || `Request failed (${response.status})`);
  return result;
}
