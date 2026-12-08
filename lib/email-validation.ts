/**
 * Email format check shared by the RFQ form (browser) and /api/rfq (server),
 * so both sides accept and reject exactly the same addresses.
 *
 * Deliberately stricter than <input type="email">: it requires a dot-separated
 * domain with a letter TLD (rejects "name@localhost"), forbids leading, trailing
 * and double dots in the local part, and never allows whitespace or line breaks
 * (which also blocks header injection through the address).
 */
export const EMAIL_MAX_LENGTH = 254;

const EMAIL_RE =
  /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/;

export function isValidEmail(value: string): boolean {
  if (!value || value.length > EMAIL_MAX_LENGTH) return false;
  const at = value.lastIndexOf("@");
  if (at < 1 || at > 64) return false; // local part: 1–64 characters
  return EMAIL_RE.test(value);
}
