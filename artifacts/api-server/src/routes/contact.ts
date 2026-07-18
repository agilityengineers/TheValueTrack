import { Router } from "express";

const router = Router();

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

router.post("/contact", (req, res) => {
  const raw = (req.body ?? {}) as Partial<Record<keyof ContactPayload, unknown>>;
  const submission: ContactPayload = {
    name: typeof raw.name === "string" ? raw.name.trim() : "",
    email: typeof raw.email === "string" ? raw.email.trim() : "",
    phone: typeof raw.phone === "string" ? raw.phone.trim() : "",
    message: typeof raw.message === "string" ? raw.message.trim() : "",
  };

  const errors: Partial<Record<keyof ContactPayload, string>> = {};
  if (!submission.name) errors.name = "Please enter your name.";
  if (!submission.email) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(submission.email))
    errors.email = "Please enter a valid email address.";
  if (!submission.message)
    errors.message = "Please tell us a bit about your business.";

  if (Object.keys(errors).length > 0) {
    res.status(400).json({ ok: false, errors });
    return;
  }

  // TODO: Connect a real email / form service before go-live.
  // Replace the req.log.info below with delivery to e.g.:
  //   - a transactional email API (Resend, SendGrid, Postmark) sending to the
  //     Value Track inbox,
  //   - a form service (Formspree, Basin) or CRM webhook (HubSpot),
  // and add spam protection (honeypot / rate limit / turnstile) as needed.
  req.log.info({ ...submission, receivedAt: new Date().toISOString() }, "[contact] New submission");

  res.json({ ok: true });
});

export default router;
