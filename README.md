# Anuj Bishnoi — Portfolio

Full stack developer portfolio built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion, Lenis (smooth scroll)
- **Email:** Nodemailer via Gmail App Password

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Copy `.env.local.example` to `.env.local` and fill in:

| Variable     | Description                                                      |
| ------------ | ------------------------------------------------------------------ |
| `GMAIL_USER` | The Gmail address that sends/receives contact form submissions     |
| `GMAIL_PASS` | A 16-character Gmail **App Password** (not your regular password)  |

### Generating a Gmail App Password

1. Go to [myaccount.google.com/security](https://myaccount.google.com/security)
2. Enable 2-Factor Authentication (required for App Passwords to appear)
3. Search **"App Passwords"** → create one named `Portfolio Contact Form`
4. Copy the 16-character password (no spaces) into `GMAIL_PASS`

## Deploying to Vercel

1. Push this repo to GitHub
2. Import the repo into [Vercel](https://vercel.com/new)
3. Add `GMAIL_USER` and `GMAIL_PASS` under **Project Settings → Environment Variables** (for Production, Preview, and Development)
4. Deploy
5. After deploy, update `BASE_URL` in `app/layout.tsx` and `app/sitemap.ts`, and the `Sitemap:` line in `public/robots.txt`, if you're using a custom domain instead of the default `*.vercel.app` URL

## Testing the Contact Form After Deploy

- [ ] Submit the form with valid data → confirm a real email arrives in the inbox set as `GMAIL_USER`
- [ ] Submit with an invalid email format → confirm a clear validation error shows, no email sent
- [ ] Submit 4+ times within a minute from the same IP → confirm the 4th request is rate-limited (429 response)
- [ ] Check that replying to the received email goes back to the visitor's address (not your own)
- [ ] Confirm the success state clears the form and the error state lets the visitor retry

## Resume

No resume PDF is wired up yet. To enable the **View Resume** / **Download Resume** buttons (in the navbar and About section):

1. Add the PDF to `/public`, e.g. `/public/resume-anuj-bishnoi.pdf`
2. In `lib/site.ts`, set `resumeUrl: '/resume-anuj-bishnoi.pdf'`

Both buttons appear automatically — no other code changes needed.
