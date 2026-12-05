// scripts/check-production.mjs
// Checks that production environment variables are correctly configured.
// No network calls, no mail, no side effects. Reads process.env directly.
//
// Usage:
//   tsx scripts/check-production.mjs
//
// The script reads the CURRENT process environment only. It does NOT load
// .env.local or any other secrets file — set variables in your shell first:
//   export CONTACT_ORIGIN=https://alokvvs.dk
//   export SMTP_HOST=smtp.simply.com SMTP_PORT=587
//   export SMTP_USER=kontakt@alokvvs.dk CONTACT_EMAIL=kontakt@alokvvs.dk
//   read -rs SMTP_PASSWORD && export SMTP_PASSWORD   # typed, never echoed or stored
//   tsx scripts/check-production.mjs
//
// Output: variable names and problem descriptions only — never values.
//
// IMPORTANT: Passing these checks means the variables are present and
// correctly formatted. It does NOT verify that Simply.com accepts the SMTP login,
// that the Redis instance is reachable, or that HTTPS certificates are valid.

import { checkProductionConfig } from "../src/lib/contact/production-config.js";

const result = checkProductionConfig(process.env);

if (result.ok) {
  console.log("OK: Produktionskonfigurationen ser korrekt ud.");
  console.log(`\nBemærk: ${result.note}`);
  process.exit(0);
} else {
  console.error(`FEJL: ${result.problems.length} konfigurationsproblem(er) fundet:\n`);
  for (const { variable, description } of result.problems) {
    console.error(`  ${variable}\n    ${description}\n`);
  }
  process.exit(1);
}
