import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

const RECAPTCHA_ACTION = 'CONTACT';
const MIN_SCORE = 0.5; // 0.0 = very likely a bot, 1.0 = very likely a human

// Ask reCAPTCHA Enterprise to assess the token the browser got from grecaptcha.enterprise.execute.
// Needs RECAPTCHA_PROJECT_ID (Google Cloud project) and RECAPTCHA_API_KEY (an API key allowed
// to call the reCAPTCHA Enterprise API). Docs: cloud.google.com/recaptcha/docs/create-assessment-website
async function verifyRecaptcha(token) {
  const projectId = process.env.RECAPTCHA_PROJECT_ID;
  const apiKey = process.env.RECAPTCHA_API_KEY;
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  if (!projectId || !apiKey || !siteKey) {
    return { ok: false, reason: 'reCAPTCHA is not configured on the server' };
  }

  const res = await fetch(
    `https://recaptchaenterprise.googleapis.com/v1/projects/${projectId}/assessments?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event: { token, siteKey, expectedAction: RECAPTCHA_ACTION } }),
    },
  );
  if (!res.ok) return { ok: false, reason: `assessment request failed (${res.status})` };

  const assessment = await res.json();
  const { valid, invalidReason, action } = assessment.tokenProperties ?? {};
  if (!valid) return { ok: false, reason: `invalid token: ${invalidReason}` };
  if (action !== RECAPTCHA_ACTION) return { ok: false, reason: `unexpected action: ${action}` };

  const score = assessment.riskAnalysis?.score ?? 0;
  if (score < MIN_SCORE) return { ok: false, reason: `low score: ${score}` };
  return { ok: true };
}

export async function POST(request) {
  const { email, name, message, token } = await request.json();

  if (!email || !name || !message) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }
  if (!token) {
    return NextResponse.json({ error: 'Missing reCAPTCHA token' }, { status: 400 });
  }

  const check = await verifyRecaptcha(token);
  if (!check.ok) {
    console.warn('reCAPTCHA rejected:', check.reason);
    return NextResponse.json({ error: 'reCAPTCHA check failed' }, { status: 403 });
  }

  const transport = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.MY_EMAIL,
      pass: process.env.MY_PASSWORD,
    },
  });

  try {
    await transport.sendMail({
      from: process.env.MY_EMAIL,
      to: process.env.MY_EMAIL,
      replyTo: email,
      subject: `PortfolioWebsite - ${name} (${email})`,
      text: message,
    });
    return NextResponse.json({ message: 'Email sent' });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
