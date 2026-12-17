// Shared between the contact form and its API route so both validate the
// same way (deck slide 52: name, company, email, optional phone, a topic,
// and a message).

export const CONTACT_TOPICS = [
  'Value growth',
  'Business exit',
  'Valuation',
  'Speaking',
  'Collaboration',
  'Other',
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export type ContactFields = {
  name: string;
  company: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

export const EMPTY_CONTACT: ContactFields = {
  name: '',
  company: '',
  email: '',
  phone: '',
  topic: '',
  message: '',
};

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// Required: name, email, topic. Company, phone and message are optional.
export function validateContact(form: ContactFields): ContactErrors {
  const errors: ContactErrors = {};
  if (!form.name.trim()) errors.name = 'Please enter your name.';
  if (!form.email.trim()) errors.email = 'Please enter your email.';
  else if (!EMAIL_RE.test(form.email.trim())) errors.email = 'Please enter a valid email address.';
  if (!(CONTACT_TOPICS as readonly string[]).includes(form.topic)) {
    errors.topic = 'Please choose what you would like to discuss.';
  }
  return errors;
}
