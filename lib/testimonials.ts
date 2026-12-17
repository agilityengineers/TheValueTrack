// Client quotes for the home page (deck slide 11), one per pathway.
//
// Quotes are managed in the admin (Client quotes). These two are the quotes on
// the previous getonthevaluetrack.com home page, word for word: the starting
// content loaded into the admin, hidden until someone ticks "Show on website".
// With no database connected they stay hidden here too (`approved: false`).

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
