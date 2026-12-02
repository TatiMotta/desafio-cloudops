export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export function buildUrl(path, base = API_URL) {
  return `${base.replace(/\/$/, '')}${path}`;
}

export async function listTasks() {
  return (await fetch(buildUrl('/api/tasks'))).json();
}

export async function addTask(title) {
  const res = await fetch(buildUrl('/api/tasks'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  return res.json();
}

export async function toggleTask(id) {
  return (await fetch(buildUrl(`/api/tasks/${id}`), { method: 'PATCH' })).json();
}

export async function removeTask(id) {
  await fetch(buildUrl(`/api/tasks/${id}`), { method: 'DELETE' });
}
