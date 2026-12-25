// Emails each consultation request from the website to Tutti Motion, using Resend (resend.com).
// Vercel runs this file at /api/consultation. The key is the RESEND_API_KEY environment variable
// in Vercel. Never write it in this file, because the repository is public.

const FROM = 'Tutti Motion website <requests@forms.tuttimotion.com>';
const TO = 'info@tuttimotion.com';
const MAX_LENGTH = 25_000; // characters, all fields together

export async function POST(request) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return answer(400);
  }

  const field = (name) => String(form.get(name) ?? '').replace(/\r\n?/g, '\n').trim();
  const name = field('name').replace(/\s+/g, ' ');
  const email = field('email');
  const message = field('message');

  // The page checks these first, so only automated or broken requests should fail here.
  const complete = name && message && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  const text = [
    message,
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Wedding date: ${field('date') || 'To be decided'}`,
    `Wedding location: ${field('location') || 'To be decided'}`,
    `Availability for a consultation: ${field('availability') || 'Flexible'}`,
    '',
    `Sent from the form on tuttimotion.com. Your reply goes to ${email}.`,
  ].join('\n');
  if (!complete || field('leave_blank') || text.length > MAX_LENGTH) return answer(400);

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM,
        to: TO,
        reply_to: email,
        subject: `Consultation request from ${name.slice(0, 100)}`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return answer(200);
    console.error('Resend refused the email:', response.status, await response.text());
  } catch (error) {
    console.error('Resend could not be reached:', error);
  }
  return answer(502);
}

// The page only looks at the status. The text is for visitors whose browser runs no scripts.
function answer(status) {
  const text = status === 200
    ? 'Thank you. Your consultation request has been sent to Tutti Motion.'
    : `Your request could not be sent. Please write to ${TO} instead.`;
  return new Response(text, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
