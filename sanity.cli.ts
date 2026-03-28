/** Sanity CLI configuration. Used by `npx sanity` commands (e.g., seed scripts). */

import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: "66dovfnn",
    dataset: "production",
  },
});
