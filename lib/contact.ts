export type ContactPayload = {
  name: string;
  email: string;
  message: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
