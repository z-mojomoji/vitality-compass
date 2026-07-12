import { json, sendAdminEmail, validateContact } from "./_lib";

export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(400, { error: "Invalid JSON" });
  }
  const v = validateContact(body);
  if (!v.ok) return json(400, { error: v.error });
  if (v.data.spam) return json(200, { ok: true }); // honeypot: pretend success, send nothing

  try {
    await sendAdminEmail(
      `New contact message from ${v.data.name}`,
      `Name: ${v.data.name}\nEmail: ${v.data.email}\n\n${v.data.message}`,
    );
  } catch (e) {
    console.error("contact: email failed", e);
    return json(502, { error: "Could not send your message. Please email us directly." });
  }

  return json(200, { ok: true });
}
