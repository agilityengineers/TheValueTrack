// Shared between the contact form and its API route so both validate the
// same way (deck slide 52: name, company, email, optional phone, a topic,
// and a message). The speaking inquiry form on /speaking/ uses the same
// fields with the topic fixed to "Speaking", plus an event date and a format.

export const CONTACT_TOPICS = [
  'Value growth',
  'Business exit',
  'Valuation',
  'Speaking',
  'Collaboration',
  'Other',
] as const;

// Offered as well when visitors schedule through the form instead of Calendly
// (Site settings → How visitors schedule), so those requests stand out in Leads.
export const SCHEDULING_TOPIC = 'Schedule a conversation';

export type ContactTopic = (typeof CONTACT_TOPICS)[number];

// Formats offered on the speaking inquiry form (deck slide 37 notes).
export const SPEAKING_FORMATS = [
  'Keynote',
  'Workshop',
  'Panel',
  'Podcast',
  'Interview',
  'Facilitated discussion',
] as const;

export type ContactFields = {
  name: string;
  company: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  // Speaking inquiries only.
  eventDate: string;
  format: string;
};

export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

export const EMPTY_CONTACT: ContactFields = {
  name: '',
  company: '',
  email: '',
  phone: '',
  topic: '',
  message: '',
  eventDate: '',
  format: '',
};

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// Required: name, email, topic. Company, phone and message are optional.
export function validateContact(form: ContactFields): ContactErrors {
  const errors: ContactErrors = {};
  if (!form.name.trim()) errors.name = 'Please enter your name.';
  if (!form.email.trim()) errors.email = 'Please enter your email.';
  else if (!EMAIL_RE.test(form.email.trim())) errors.email = 'Please enter a valid email address.';
  if (form.topic !== SCHEDULING_TOPIC && !(CONTACT_TOPICS as readonly string[]).includes(form.topic)) {
    errors.topic = 'Please choose what you would like to discuss.';
  }
  return errors;
}
