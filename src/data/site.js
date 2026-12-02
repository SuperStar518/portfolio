/**
 * Site-wide contact details and social links.
 * Edit these values directly — there is no admin panel or database.
 */

export const CONTACT_EMAIL = "cocomasubp@gmail.com";

// Leave a link empty ("") to hide it from the footer.
export const SOCIAL_LINKS = [
  { label: "Instagram", href: "" },
  { label: "GitHub",    href: "" },
  { label: "LinkedIn",  href: "" },
  { label: "X",         href: "" },
  { label: "YouTube",   href: "" },
  { label: "Behance",   href: "" },
  { label: "Dribbble",  href: "" },
  { label: "WhatsApp",  href: "" },
];

/**
 * Opens the visitor's email app with a pre-filled message to CONTACT_EMAIL.
 * Replaces the old /api/contact endpoint so the site needs no backend.
 */
export function openEmailDraft({ name, replyTo, message }) {
  const subject = `New message from ${name}`;
  const signature = replyTo ? `${name} (${replyTo})` : name;
  const body = `${message}\n\n— ${signature}`;
  window.location.href =
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
