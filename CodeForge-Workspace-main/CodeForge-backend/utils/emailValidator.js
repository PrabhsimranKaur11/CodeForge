import validator from "validator";
import dns from "node:dns/promises";

// Common disposable/fake email domains
const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "10minutemail.com",
  "tempmail.com",
  "guerrillamail.com",
  "throwawaymail.com",
  "yopmail.com",
  "sharklasers.com",
  "dispostable.com",
  "getnada.com",
  "inboxkitten.com",
  "fakeinbox.com",
  "burnermail.io",
  "trashmail.com",
  "test.com",
  "example.com",
]);

/**
 * Validates that an email address is syntactically valid,
 * not from a known disposable provider, and has active DNS MX records.
 */
export async function validateEmailDomain(email) {
  if (!email || typeof email !== "string") {
    return { valid: false, message: "Email is required." };
  }

  const trimmed = email.toLowerCase().trim();

  // 1. Basic format
  if (!validator.isEmail(trimmed)) {
    return { valid: false, message: "Please enter a valid email address format (e.g. name@domain.com)." };
  }

  const [username, domain] = trimmed.split("@");

  // 2. Prevent obvious single-letter or bogus test usernames on major providers
  if (username.length < 2 && ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "icloud.com"].includes(domain)) {
    return { valid: false, message: `The address '${trimmed}' is invalid. Username must be at least 2 characters.` };
  }

  // 3. Reject disposable/temporary domains
  if (DISPOSABLE_DOMAINS.has(domain)) {
    return { valid: false, message: `The email domain '@${domain}' is a temporary/disposable service and is not allowed.` };
  }

  // 4. DNS MX record validation (checks if the domain actually has active mail exchange servers)
  try {
    const mxRecords = await dns.resolveMx(domain);
    if (!mxRecords || mxRecords.length === 0) {
      return { valid: false, message: `The domain '@${domain}' exists but has no active mail exchange (MX) servers configured.` };
    }
  } catch (err) {
    if (err.code === "ENOTFOUND" || err.code === "ENODATA") {
      return { valid: false, message: `The email domain '@${domain}' does not exist or cannot receive mail.` };
    }
    // In case of transient DNS query timeout, allow known major domains to proceed
    const COMMON_DOMAINS = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "icloud.com", "proton.me", "protonmail.com"];
    if (!COMMON_DOMAINS.includes(domain)) {
      return { valid: false, message: `Unable to verify mail server for '@${domain}'. Please check the domain spelling.` };
    }
  }

  return { valid: true };
}
