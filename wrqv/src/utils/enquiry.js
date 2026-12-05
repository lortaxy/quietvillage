import { siteConfig } from '../config/site.js';

const MAX_LENGTH = { name: 100, email: 254, whatsapp: 30, guests: 2, message: 1500 };
const CONTROL_CHARACTERS = /[\u0000-\u001F\u007F]/g;
const CONTROL_CHARACTERS_EXCEPT_NEWLINES = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

const cleanLine = (value, maxLength) => String(value ?? '').replace(CONTROL_CHARACTERS, ' ').trim().slice(0, maxLength);

/**
 * Builds the mailto: link for a booking enquiry. Every value is length-limited, stripped of
 * control characters and URL-encoded, and the tour must be one we actually offer, so the
 * subject and body cannot be used to inject extra headers (Bcc, Cc, ...) into the email.
 */
export function buildEnquiryMailto(values, allowedTours) {
  const tour = allowedTours.includes(values.tour) ? values.tour : '';
  const date = /^\d{4}-\d{2}-\d{2}$/.test(values.date) ? values.date : '';

  const subject = `Booking enquiry: ${tour || siteConfig.name}`;
  const body = [
    `Name: ${cleanLine(values.name, MAX_LENGTH.name)}`,
    `Email: ${cleanLine(values.email, MAX_LENGTH.email)}`,
    `WhatsApp: ${cleanLine(values.whatsapp, MAX_LENGTH.whatsapp).replace(/[^0-9+()\- ]/g, '')}`,
    `People: ${cleanLine(values.guests, MAX_LENGTH.guests).replace(/\D/g, '')}`,
    `Date: ${date}`,
    `Tour: ${tour}`,
    '',
    String(values.message ?? '').replace(CONTROL_CHARACTERS_EXCEPT_NEWLINES, '').slice(0, MAX_LENGTH.message),
  ].join('\n');

  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
