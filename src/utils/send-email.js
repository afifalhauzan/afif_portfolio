// POST the contact form (plus its reCAPTCHA token) to /api/email.
// Throws on any non-2xx response so the form can show an error toast.
export async function sendEmail(data) {
  const res = await fetch('/api/email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error || `Request failed (${res.status})`);
  return body;
}
