const API_URL = "http://localhost:3000/api/tasks";

async function request(url, options) {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  if (response.status === 204) return;

  return response.json();
}

export function getTasks() {
  return request(API_URL);
}

export function createTask(title) {
  return request(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title })
  });
}

export function updateTask(id, changes) {
  return request(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(changes)
  });
}

export function removeTask(id) {
  return request(`${API_URL}/${id}`, {
    method: 'DELETE'
  });
}