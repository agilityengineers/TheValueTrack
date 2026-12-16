import StatStrip, { type StatItem } from '../StatStrip';
import { LayersIcon, MicIcon, PinIcon, UsersIcon } from '../icons';

const FACTS: StatItem[] = [
  { icon: <UsersIcon />, label: 'Audiences', value: 'Owners & Advisors' },
  { icon: <MicIcon size={42} strokeWidth={1.6} />, label: 'Formats', value: 'Talks & Workshops' },
  { icon: <LayersIcon size={42} strokeWidth={1.6} />, label: 'Choose From', value: 'Five Topics' },
  { icon: <PinIcon size={42} strokeWidth={1.6} />, label: 'Based In', value: 'Metro Atlanta' },
];

export default function SpeakerFacts() {
  return <StatStrip label="Speaking at a glance" items={FACTS} compact />;
}
