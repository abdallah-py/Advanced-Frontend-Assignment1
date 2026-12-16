const API_URL = "http://localhost:3000/api/tasks";

async function request(url, options) {
  const response = await fetch(url, options);

  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new Error(data?.error || `Request failed: ${response.status}`);
  }

  if (response.status === 204) return;

  return response.json();
}

export function getTasks(userId) {
  return request(`${API_URL}?userId=${encodeURIComponent(userId)}`);
}

export function createTask(title, userId) {
  return request(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, userId })
  });
}

export function updateTask(id, changes, userId) {
  return request(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...changes, userId })
  });
}

export function removeTask(id, userId) {
  return request(`${API_URL}/${id}?userId=${encodeURIComponent(userId)}`, {
    method: 'DELETE'
  });
}