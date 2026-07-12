import {
  bookingDescription,
  createCalendarEvent,
  json,
  sendAdminEmail,
  validateBooking,
} from "./_lib";

export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(400, { error: "Invalid JSON" });
  }
  const v = validateBooking(body);
  if (!v.ok) return json(400, { error: v.error });

  try {
    await createCalendarEvent(v.data);
  } catch (e) {
    console.error("book: calendar failed", e);
    return json(502, { error: "Could not create the booking. Please try again or contact us directly." });
  }

  try {
    await sendAdminEmail(`New consultation booking: ${v.data.fullName}`, bookingDescription(v.data));
  } catch (e) {
    // Booking is already on the calendar — don't fail the request over the notification.
    console.error("book: admin email failed", e);
  }

  return json(200, { ok: true });
}
