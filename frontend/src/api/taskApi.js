const BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${BASE_URL}/api/tasks${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    throw new Error('Cannot reach the server. Check your connection and make sure the backend is running.');
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || `Request failed with status ${response.status}.`);
  }
  if (response.status !== 204 && data === null) {
    throw new Error('The server sent an invalid response. Check the VITE_API_URL value.');
  }
  return data;
}

export const getTasks = () => request('');
export const createTask = (task) => request('', { method: 'POST', body: JSON.stringify(task) });
export const updateTask = (id, changes) =>
  request(`/${id}`, { method: 'PUT', body: JSON.stringify(changes) });
export const deleteTask = (id) => request(`/${id}`, { method: 'DELETE' });
