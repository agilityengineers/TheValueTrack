// Client quotes for the home page (deck slide 11), one per pathway.
//
// The section stays hidden until at least one quote is marked approved.
// The two below are the quotes on the current getonthevaluetrack.com home
// page, word for word. David has said he will supply newer ones; set
// `approved: true` only once he confirms the wording and attribution.

export type Testimonial = {
  pathway: 'Value growth' | 'Business exit';
  quote: string;
  attribution: string;
  company: string;
  approved: boolean;
};

export const testimonials: Testimonial[] = [
  {
    pathway: 'Value growth',
    quote:
      'The Value Track team brings so much. The work they do is immensely valuable and gives me an executable plan that keeps the end in mind. And the trust - the listening, the engagement - with their whole team is really high.',
    attribution: 'E.S., Owner & Value Track Client',
    company: 'Professional Services Firm',
    approved: false,
  },
  {
    pathway: 'Business exit',
    quote:
      'David and the team negotiated non-stop, allowing me to bring in new business. Even after we had a firm offer, they were able to increase the sale price based on the value of these additional client contracts.',
    attribution: 'J.D., Owner & Value Track Client',
    company: 'Commercial Cleaning Company',
    approved: false,
  },
];
