import "server-only";

import { cacheLife } from "next/cache";

/**
 * Cache Components does not allow reading the clock during prerender.
 * Cache the year so static pages stay prerenderable.
 */
export async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife("days");

  return new Date().getFullYear();
}
