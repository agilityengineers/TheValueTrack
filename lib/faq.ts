// The fifteen questions from deck slides 42–43, word for word, in two groups.

export type FaqItem = { question: string; answer: string };
export type FaqGroup = { id: string; title: string; items: FaqItem[] };

export const faqGroups: FaqGroup[] = [
  {
    id: 'building-value',
    title: 'Building value and planning your exit',
    items: [
      {
        question: 'What is exit planning?',
        answer:
          'It aligns your business, personal and financial goals so you can build value, preserve options and eventually transition on your terms.',
      },
      {
        question: 'When should I start exit planning?',
        answer:
          'The earlier, the better. Giving yourself several years creates time to improve value, address risks and prepare for a successful transition.',
      },
      {
        question: 'Can you help if I’m not ready to sell?',
        answer:
          'Absolutely. We help owners strengthen performance, reduce risk and build a more valuable, transferable business at any stage.',
      },
      {
        question: 'What does “think like a buyer” mean?',
        answer:
          'Look at your business through a buyer’s eyes: sustainable earnings, growth potential, risk, management depth and dependence on you.',
      },
      {
        question: 'How can I increase the value of my business?',
        answer:
          'Focus on sustainable profitability, a strong team, repeatable systems, diversified customers and growth opportunities that a future owner can capitalize on.',
      },
      {
        question: 'What is my business worth?',
        answer:
          'Value depends on normalized earnings, growth, risk, industry dynamics and buyer demand. We help you understand a realistic range and its drivers.',
      },
      {
        question: 'Why does personal exit readiness matter?',
        answer:
          'Your financial needs, family goals, identity and plans for life after ownership are just as important as preparing the business.',
      },
      {
        question: 'Who should be on my advisory team?',
        answer:
          'We work collaboratively with your CPA, attorney, wealth advisor and other specialists to coordinate business, financial, tax and personal planning.',
      },
    ],
  },
  {
    id: 'selling-your-business',
    title: 'Exit options and selling your business',
    items: [
      {
        question: 'What are my exit and succession options?',
        answer:
          'Options include a third-party sale, family or management succession, a partial sale, or bringing in a strategic partner. The right choice depends on your goals.',
      },
      {
        question: 'What if a buyer approaches me unexpectedly?',
        answer:
          'Before sharing sensitive information or negotiating, understand your value, the buyer’s objectives, your alternatives and the proposed deal terms.',
      },
      {
        question: 'How do I prepare my business for sale?',
        answer:
          'We help identify value gaps, organize financial information, reduce risks, strengthen operations and prepare for buyer scrutiny and due diligence.',
      },
      {
        question: 'How long does it take to sell a business?',
        answer:
          'A sale often takes many months. Timing depends on preparation, finding the right buyer, negotiating terms, due diligence and financing.',
      },
      {
        question: 'How is confidentiality protected during a sale?',
        answer:
          'We use a controlled process, including confidentiality agreements, buyer screening and carefully staged disclosure of sensitive information.',
      },
      {
        question: 'How do you differ from a traditional broker?',
        answer:
          'We combine value growth, exit strategy and hands-on sell-side M&A experience, drawing on corporate finance, operations and transaction expertise.',
      },
      {
        question: 'How do I get started?',
        answer:
          'Begin with a complimentary, confidential 30-minute conversation to discuss your goals, circumstances and potential next steps, without pressure.',
      },
    ],
  },
];
