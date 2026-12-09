import * as migration_20261021_000000_posts_featured_image from "./20261021_000000_posts_featured_image";
import * as migration_20261209_120000_page_content from "./20261209_120000_page_content";

export const migrations = [
  {
    up: migration_20261021_000000_posts_featured_image.up,
    down: migration_20261021_000000_posts_featured_image.down,
    name: "20261021_000000_posts_featured_image",
  },
  {
    up: migration_20261209_120000_page_content.up,
    down: migration_20261209_120000_page_content.down,
    name: "20261209_120000_page_content",
  },
];
