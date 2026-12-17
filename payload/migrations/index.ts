import * as migration_20261217_151314_initial from './20261217_151314_initial';
import * as migration_20261217_205020_speaking_engagement_links from './20261217_205020_speaking_engagement_links';

export const migrations = [
  {
    up: migration_20261217_151314_initial.up,
    down: migration_20261217_151314_initial.down,
    name: '20261217_151314_initial',
  },
  {
    up: migration_20261217_205020_speaking_engagement_links.up,
    down: migration_20261217_205020_speaking_engagement_links.down,
    name: '20261217_205020_speaking_engagement_links'
  },
];
