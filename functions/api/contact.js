/**
 * Cloudflare Pages Function — POST /api/contact
 *
 * Delivery integration. Configured through environment variables so no
 * credentials live in source control:
 *
 *   CONTACT_PROVIDER = "resend"
 *   RESEND_API_KEY   = <provider key>
 *   CONTACT_TO       = destination address (defaults to sixoratechnologies@gmail.com)
 *   CONTACT_FROM     = verified sender address
 *
 * If no provider is configured the endpoint returns 503 and the client shows a
 * real failure message instead of claiming the message was sent.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

export function validateContactBody(body) {
  const errors = [];
  if (!body || typeof body !== 'object') return ['Malformed request body.'];
  if (typeof body.name !== 'string' || body.name.trim().length < 2) errors.push('Invalid name.');
  if (typeof body.email !== 'string' || !EMAIL_RE.test(body.email.trim())) errors.push('Invalid email.');
  if (typeof body.category !== 'string' || !body.category) errors.push('Missing category.');
  if (typeof body.message !== 'string' || body.message.trim().length < 20) errors.push('Message too short.');
  if (typeof body.message === 'string' && body.message.length > 2000) errors.push('Message too long.');
  return errors;
}

export async function onRequestPost({ request, env }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'Invalid JSON.' }, { status: 400 });
  }

  const errors = validateContactBody(body);
  if (errors.length > 0) {
    return Response.json({ ok: false, errors }, { status: 422 });
  }

  const provider = env.CONTACT_PROVIDER;
  const to = env.CONTACT_TO || 'sixoratechnologies@gmail.com';

  if (provider === 'resend') {
    if (!env.RESEND_API_KEY || !env.CONTACT_FROM) {
      return Response.json({ ok: false, error: 'Email provider is not fully configured.' }, { status: 503 });
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM,
        to: [to],
        reply_to: body.email.trim(),
        subject: `[Portfolio] ${body.category} — ${body.name.trim()}`,
        text: [
          `Name: ${body.name.trim()}`,
          `Email: ${body.email.trim()}`,
          `Category: ${body.category}`,
          `Budget: ${body.budget || 'not specified'}`,
          '',
          body.message.trim(),
        ].join('\n'),
      }),
    });

    if (!res.ok) {
      return Response.json({ ok: false, error: 'Delivery provider rejected the message.' }, { status: 502 });
    }
    return Response.json({ ok: true }, { status: 200 });
  }

  return Response.json(
    { ok: false, error: 'No contact provider configured. Set CONTACT_PROVIDER.' },
    { status: 503 },
  );
}
