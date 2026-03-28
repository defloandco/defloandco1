/** Sanity Studio configuration. Embedded at /studio via Next.js App Router. */

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { media } from "sanity-plugin-media";
import { schemaTypes } from "./sanity/schemas";
import { projectId, dataset } from "./sanity/env";

export default defineConfig({
  name: "defloandco",
  title: "DeFlo & Co",
  projectId,
  dataset,
  basePath: "/studio",
  plugins: [structureTool(), media()],
  schema: { types: schemaTypes },
});
