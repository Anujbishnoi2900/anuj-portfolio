import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

// ── Lightweight in-memory rate limiter ──────────────────────────────────────
// NOTE: this resets whenever the serverless function cold-starts and is only
// per-instance — it stops casual abuse/double-submits but is NOT a durable
// global rate limit. For real protection at scale, swap this for Upstash
// Redis (free tier works well on Vercel) — see README / final report.
const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const RATE_LIMIT_MAX = 3; // max submissions per IP per window
const hits = new Map<string, { count: number; reset: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now > entry.reset) {
    hits.set(ip, { count: 1, reset: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return req.headers.get('x-real-ip') ?? 'unknown';
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Strips CR/LF so user input can never inject extra SMTP/email headers.
function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a minute and try again.' },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { name, email, phone, subject, message, company } = body;

    // Honeypot — a real visitor never fills this hidden field. Bots that
    // auto-fill every input will, so silently "succeed" without sending mail.
    if (typeof company === 'string' && company.trim().length > 0) {
      return NextResponse.json({ success: true });
    }

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof message !== 'string'
    ) {
      return NextResponse.json({ error: 'Invalid submission.' }, { status: 400 });
    }

    if (!name.trim() || !email.trim() || !message.trim()) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
    }

    if (!EMAIL_RE.test(email.trim())) {
      return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
    }

    if (message.trim().length < 10) {
      return NextResponse.json({ error: 'Message is too short.' }, { status: 400 });
    }

    // Hard length caps — defense against abuse / oversized payloads.
    if (
      name.length > 120 ||
      email.length > 200 ||
      (phone && String(phone).length > 30) ||
      (subject && String(subject).length > 200) ||
      message.length > 5000
    ) {
      return NextResponse.json({ error: 'One or more fields is too long.' }, { status: 400 });
    }

    if (!process.env.GMAIL_USER || !process.env.GMAIL_PASS) {
      console.error('Contact email error: missing GMAIL_USER / GMAIL_PASS env vars');
      return NextResponse.json(
        { error: 'Email service is not configured yet. Please reach out via WhatsApp instead.' },
        { status: 500 }
      );
    }

    const safeName = sanitizeHeaderValue(name);
    const safeSubject = subject ? sanitizeHeaderValue(String(subject)) : '';

    // Create transporter — uses Gmail App Password stored in env
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,   // your gmail e.g. anujbeniwal96929@gmail.com
        pass: process.env.GMAIL_PASS,   // 16-char App Password from Google Account
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,            // sends to yourself
      replyTo: email.trim(),                 // reply goes to visitor's email
      subject: `[Portfolio] ${safeSubject || 'New message'} — from ${safeName}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;background:#0A0A0A;color:#F8FAFC;border-radius:12px;overflow:hidden;">
          <div style="background:linear-gradient(135deg,#D4AF37,#F59E0B);padding:24px 28px;">
            <h2 style="margin:0;font-size:20px;color:#0A0A0A;font-weight:700;">New Portfolio Message</h2>
          </div>
          <div style="padding:28px;">
            <table style="width:100%;border-collapse:collapse;">
              <tr><td style="padding:8px 0;color:#94A3B8;font-size:13px;width:110px;">Name</td><td style="padding:8px 0;font-weight:600;">${escapeHtml(safeName)}</td></tr>
              <tr><td style="padding:8px 0;color:#94A3B8;font-size:13px;">Email</td><td style="padding:8px 0;font-weight:600;"><a href="mailto:${escapeHtml(email.trim())}" style="color:#D4AF37;">${escapeHtml(email.trim())}</a></td></tr>
              <tr><td style="padding:8px 0;color:#94A3B8;font-size:13px;">Phone</td><td style="padding:8px 0;font-weight:600;">${escapeHtml(phone ? String(phone) : '—')}</td></tr>
              <tr><td style="padding:8px 0;color:#94A3B8;font-size:13px;">Subject</td><td style="padding:8px 0;font-weight:600;">${escapeHtml(safeSubject || '—')}</td></tr>
            </table>
            <div style="margin-top:20px;padding:16px;background:#111827;border-radius:8px;border-left:3px solid #D4AF37;">
              <div style="color:#94A3B8;font-size:12px;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.1em;">Message</div>
              <div style="font-size:15px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(message)}</div>
            </div>
            <div style="margin-top:20px;text-align:center;">
              <a href="mailto:${escapeHtml(email.trim())}" style="display:inline-block;background:linear-gradient(135deg,#D4AF37,#F59E0B);color:#0A0A0A;padding:12px 28px;border-radius:100px;text-decoration:none;font-weight:700;font-size:13px;">Reply to ${escapeHtml(safeName)}</a>
            </div>
          </div>
          <div style="padding:16px 28px;border-top:1px solid rgba(255,255,255,0.07);text-align:center;color:#475569;font-size:12px;">
            Sent from your portfolio — anujdev.site
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Contact email error:', err);
    return NextResponse.json({ error: 'Failed to send message. Please try again.' }, { status: 500 });
  }
}
