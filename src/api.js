const BASE = "http://localhost:5000/api/progress";

async function handle(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  return res.json();
}

export async function fetchProgress() {
  console.log("This is actually calling.")
  const res = await fetch(BASE);
  return handle(res);
}

export async function updateProgress(classId, payload) {
  const res = await fetch(`${BASE}/${classId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handle(res);
}

export async function resetProgress() {
  const res = await fetch(`${BASE}/reset`, { method: "POST" });
  return handle(res);
}
