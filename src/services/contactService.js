// Demo only: no backend yet. When an API exists, replace the body with fetch().
export async function submitContactMessage(payload) {
  await new Promise((resolve) => setTimeout(resolve, 900));
  // Example later: return fetch("/api/contact", { method: "POST", body: JSON.stringify(payload) });
  return { ok: true, reference: "MSG-" + Math.floor(100000 + Math.random() * 900000) };
}
