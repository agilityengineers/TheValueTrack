import * as migration_20261217_151314_initial from './20261217_151314_initial';
import * as migration_20261217_205020_speaking_engagement_links from './20261217_205020_speaking_engagement_links';
import * as migration_20261220_001728_blog_front_page from './20261220_001728_blog_front_page';
import * as migration_20261220_164212_pages_and_site_settings from './20261220_164212_pages_and_site_settings';
import * as migration_20261229_171142_content_updates from './20261229_171142_content_updates';
import * as migration_20261229_223049_scheduling_choice from './20261229_223049_scheduling_choice';

export const migrations = [
  {
    up: migration_20261217_151314_initial.up,
    down: migration_20261217_151314_initial.down,
    name: '20261217_151314_initial',
  },
  {
    up: migration_20261217_205020_speaking_engagement_links.up,
    down: migration_20261217_205020_speaking_engagement_links.down,
    name: '20261217_205020_speaking_engagement_links',
  },
  {
    up: migration_20261220_001728_blog_front_page.up,
    down: migration_20261220_001728_blog_front_page.down,
    name: '20261220_001728_blog_front_page',
  },
  {
    up: migration_20261220_164212_pages_and_site_settings.up,
    down: migration_20261220_164212_pages_and_site_settings.down,
    name: '20261220_164212_pages_and_site_settings',
  },
  {
    up: migration_20261229_171142_content_updates.up,
    down: migration_20261229_171142_content_updates.down,
    name: '20261229_171142_content_updates',
  },
  {
    up: migration_20261229_223049_scheduling_choice.up,
    down: migration_20261229_223049_scheduling_choice.down,
    name: '20261229_223049_scheduling_choice'
  },
];
