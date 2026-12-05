// Outgoing mail via the domain's own Simply.com mailbox (authenticated SMTP, smtp.simply.com:587).
// Pure functions only: no network, no file I/O, no logging. Shared by the contact
// handler (runtime guard), the API route (transport) and the production preflight.
// Problem descriptions name variables only — never their values.

export type SmtpConfig = {
  host: string;
  port: 587;
  user: string;
  password: string;
  /** Sender AND recipient. Must be the authenticated mailbox, so the sender is never a foreign address. */
  contactEmail: string;
};

export type SmtpProblem = { variable: string; description: string };

export const SMTP_PORT = 587;

// Plain DNS hostname: labels of letters, digits and hyphens. No scheme, port, path or spaces.
const HOSTNAME = /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;
// Deliberately strict single address: no spaces, commas, quotes, angle brackets or semicolons.
const MAILBOX = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;

export function readSmtpConfig(
  env: Record<string, string | undefined>,
): { ok: true; config: SmtpConfig } | { ok: false; problems: SmtpProblem[] } {
  const problems: SmtpProblem[] = [];
  const fail = (variable: string, description: string) => problems.push({ variable, description });
  const { SMTP_HOST: host, SMTP_PORT: port, SMTP_USER: user, SMTP_PASSWORD: password, CONTACT_EMAIL: contactEmail } = env;

  if (!host) fail("SMTP_HOST", "Er tom eller mangler. Brug smtp.simply.com.");
  else if (!HOSTNAME.test(host)) fail("SMTP_HOST", "Skal være et rent værtsnavn uden skema, port, sti eller mellemrum.");

  if (!port) fail("SMTP_PORT", "Er tom eller mangler. Skal være 587 (STARTTLS).");
  else if (port !== String(SMTP_PORT)) fail("SMTP_PORT", "Skal være præcis 587 (STARTTLS). Andre porte understøttes ikke.");

  if (!user) fail("SMTP_USER", "Er tom eller mangler. Skal være den fulde mailadresse, der logger ind.");
  else if (!MAILBOX.test(user)) fail("SMTP_USER", "Skal være én gyldig mailadresse uden mellemrum.");

  if (!password || !password.trim()) fail("SMTP_PASSWORD", "Er tom eller mangler. Påkrævet for SMTP-login.");

  if (!contactEmail) fail("CONTACT_EMAIL", "Er tom eller mangler. Modtager- og afsenderadresse for formularen.");
  else if (!MAILBOX.test(contactEmail)) fail("CONTACT_EMAIL", "Skal være én gyldig mailadresse uden mellemrum.");
  else if (user && MAILBOX.test(user) && contactEmail.toLowerCase() !== user.toLowerCase()) {
    fail("CONTACT_EMAIL", "Skal være samme adresse som SMTP_USER (afsender skal være den konto, der logger ind).");
  }

  if (problems.length) return { ok: false, problems };
  return { ok: true, config: { host: host!, port: SMTP_PORT, user: user!, password: password!, contactEmail: contactEmail! } };
}

/**
 * Nodemailer transport options. Port 587 + STARTTLS is REQUIRED: smtp.simply.com offers
 * AUTH before encryption, so `requireTLS` guarantees credentials never travel in clear text.
 * One connection per request (no pool — serverless), bounded timeouts, no logging,
 * no file/URL access from message content.
 */
export function smtpTransportOptions(config: SmtpConfig) {
  return {
    host: config.host,
    port: config.port,
    secure: false,
    requireTLS: true,
    auth: { user: config.user, pass: config.password },
    tls: { minVersion: "TLSv1.2" as const, rejectUnauthorized: true, servername: config.host },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
    pool: false as const,
    logger: false,
    debug: false,
    disableFileAccess: true,
    disableUrlAccess: true,
  };
}
