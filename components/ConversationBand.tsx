import { routes } from '@/lib/site';
import CtaBand from './CtaBand';

// The standard closing band: the firm's one primary call to action, the
// complimentary 30-minute conversation. Headline from deck slide 51; the
// supporting line is the deck's own FAQ answer to "How do I get started?".
export default function ConversationBand() {
  return (
    <CtaBand
      id="conversation-heading"
      title="Let’s start a conversation."
      body="Begin with a complimentary, confidential 30-minute conversation to discuss your goals, circumstances and potential next steps, without pressure."
      cta={{ label: 'Schedule a Conversation', href: routes.contact }}
    />
  );
}
