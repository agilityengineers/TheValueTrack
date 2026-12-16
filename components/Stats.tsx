import StatStrip, { type StatItem } from './StatStrip';
import { AwardIcon, CalendarIcon, ChartIcon, UsersIcon } from './icons';

const STATS: StatItem[] = [
  { icon: <ChartIcon />, label: 'In Business Since', value: '2000' },
  { icon: <AwardIcon />, label: 'Owner Experience', value: '25+ Years' },
  { icon: <UsersIcon />, label: 'Our Approach', value: 'Team-Based' },
  { icon: <CalendarIcon />, label: 'Get Started', value: '60-Min Meeting' },
];

export default function Stats() {
  return <StatStrip label="The Value Track at a glance" items={STATS} />;
}
