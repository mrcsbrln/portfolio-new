export type ContactPayload = {
  name: string;
  email: string;
  message: string;
};

// One plain address only: no spaces, control chars or the characters that
// would let a value turn into a display name or address list in a mail header
const ADDR_PART = String.raw`[^\s@,;:<>"()[\]\\\x00-\x1f\x7f]+`;
const EMAIL_RE = new RegExp(`^${ADDR_PART}@${ADDR_PART}\\.${ADDR_PART}$`);

export const CONTACT_LIMITS = { name: 200, email: 320, message: 5000 };

// Shared by the form (inline hints) and the API route (rejects bad input)
export function validateContact({ name, email, message }: ContactPayload) {
  return {
    name: name.trim().length < 2 ? "Please enter your name." : "",
    email: !EMAIL_RE.test(email) ? "Please enter a valid email address." : "",
    message:
      message.trim().length < 10
        ? "Please enter a message (min. 10 characters)."
        : "",
  };
}
