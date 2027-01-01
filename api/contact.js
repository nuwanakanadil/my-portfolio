import { Resend } from 'resend';

const MAX_MESSAGE_LENGTH = 3500;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const ipHits = new Map();

function sendJson(res, statusCode, payload) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(statusCode).json(payload);
    return;
  }
  res.statusCode = statusCode;
  if (typeof res.setHeader === 'function') {
    res.setHeader('Content-Type', 'application/json');
  }
  res.end(JSON.stringify(payload));
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function sanitizeHeader(value, maxLen = 160) {
  return String(value ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
}

function isRateLimited(ip) {
  const now = Date.now();
  const entries = (ipHits.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (entries.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ip, entries);
    return true;
  }
  entries.push(now);
  ipHits.set(ip, entries);
  return false;
}

export async function handleContactRequest(req, res) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  const clientIp = String(req.headers?.['x-forwarded-for'] || 'unknown').split(',')[0].trim();
  if (isRateLimited(clientIp)) {
    sendJson(res, 429, { error: 'Too many inquiries submitted recently. Please wait a few minutes.' });
    return;
  }

  try {
    const payload = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};

    // Honeypot check: silently accept bot submissions without sending email
    if (String(payload.website || '').trim().length > 0) {
      sendJson(res, 200, { accepted: true, message: 'Thank you for your inquiry.' });
      return;
    }

    const name = sanitizeHeader(payload.name, 120);
    const email = sanitizeHeader(payload.email, 160);
    const inquiryType = sanitizeHeader(payload.inquiryType || 'General Inquiry', 80);
    const projectType = sanitizeHeader(payload.projectType || '', 80);
    const budgetRange = sanitizeHeader(payload.budgetRange || '', 120);
    const preferredTimeline = sanitizeHeader(payload.preferredTimeline || '', 120);
    const existingUrl = sanitizeHeader(payload.existingUrl || '', 240);
    const company = sanitizeHeader(payload.company || '', 120);
    const subject = sanitizeHeader(payload.subject || 'Portfolio Inquiry', 160);
    const message = String(payload.message || '').trim();

    if (!name || !email || !message) {
      sendJson(res, 400, { error: 'Name, email, and message are required.' });
      return;
    }

    if (!isValidEmail(email)) {
      sendJson(res, 400, { error: 'Please provide a valid email address.' });
      return;
    }

    if (message.length > MAX_MESSAGE_LENGTH) {
      sendJson(res, 400, { error: `Message must be under ${MAX_MESSAGE_LENGTH} characters.` });
      return;
    }

    const apiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL;
    const fromAddress = process.env.RESEND_FROM_ADDRESS || 'Nuwanaka Nadil Portfolio <onboarding@resend.dev>';

    if (!apiKey || !contactEmail) {
      sendJson(res, 503, {
        error: 'Email delivery is not configured in this environment yet.',
      });
      return;
    }

    const resend = new Resend(apiKey);
    const html = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:640px;margin:0 auto;padding:24px;color:#0f172a;">
        <h2 style="margin:0 0 12px;">New Portfolio Inquiry — ${escapeHtml(inquiryType)}</h2>
        <p style="margin:4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin:4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
        ${company ? `<p style="margin:4px 0;"><strong>Company:</strong> ${escapeHtml(company)}</p>` : ''}
        ${projectType ? `<p style="margin:4px 0;"><strong>Project Type:</strong> ${escapeHtml(projectType)}</p>` : ''}
        ${budgetRange ? `<p style="margin:4px 0;"><strong>Budget Range:</strong> ${escapeHtml(budgetRange)}</p>` : ''}
        ${preferredTimeline ? `<p style="margin:4px 0;"><strong>Preferred Timeline:</strong> ${escapeHtml(preferredTimeline)}</p>` : ''}
        ${existingUrl ? `<p style="margin:4px 0;"><strong>Existing Website:</strong> ${escapeHtml(existingUrl)}</p>` : ''}
        <p style="margin:4px 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <hr style="border:none;border-top:1px solid #e2e8f0;margin:16px 0;" />
        <pre style="white-space:pre-wrap;font-family:inherit;background:#f8fafc;padding:16px;border-radius:10px;">${escapeHtml(message)}</pre>
      </div>
    `;

    const result = await resend.emails.send({
      from: fromAddress,
      to: contactEmail,
      replyTo: email,
      subject: `[Portfolio · ${inquiryType}] ${subject}`,
      html,
    });

    if (result.error) {
      sendJson(res, 502, { error: 'The email service rejected this request. Please try again later.' });
      return;
    }

    sendJson(res, 200, {
      accepted: true,
      message: 'Your inquiry was accepted by the email service for delivery to Nuwanaka.',
    });
  } catch {
    sendJson(res, 400, { error: 'Invalid request payload.' });
  }
}

export default handleContactRequest;
