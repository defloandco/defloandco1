/** Sanity image URL builder for on-the-fly transforms. */

import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";
import { client } from "./client";

const builder = imageUrlBuilder(client);

/** Build a URL for a Sanity image asset with optional transforms. */
export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}
