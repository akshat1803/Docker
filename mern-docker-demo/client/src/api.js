// In production, nginx proxies /api to the server (see nginx.conf),
// so a relative base URL works in both dev and prod.
const BASE = "/api";

export async function getTasks() {
  const r = await fetch(`${BASE}/tasks`);
  return r.json();
}

export async function addTask(title) {
  const r = await fetch(`${BASE}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  return r.json();
}

export async function deleteTask(id) {
  await fetch(`${BASE}/tasks/${id}`, { method: "DELETE" });
}
