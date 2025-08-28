import nodemailer from 'nodemailer';

export function makeTransporter(env) {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } = env;

  // Need host+port; auth is OPTIONAL
  if (!SMTP_HOST || !SMTP_PORT) {
    console.log('[mailer] SMTP host/port missing. DRY RUN.');
    return null;
  }

  const base = {
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: String(SMTP_SECURE || 'false') === 'true',
  };

  // Only add auth if BOTH provided (smtp4dev works without)
  const opts =
    SMTP_USER && SMTP_PASS ? { ...base, auth: { user: SMTP_USER, pass: SMTP_PASS } } : base;

  return nodemailer.createTransport(opts);
}
