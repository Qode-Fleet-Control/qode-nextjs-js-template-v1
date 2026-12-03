import { Home } from "lucide-react";

// The app's name, locale and navigation. Every layout reads its links from here, so adding
// a page = adding its route under app/ AND an entry below.
// RENAME FIRST: the first UI ticket sets `name` (and `description`) to the product's own
// name. "Scaffold" is a placeholder and must never reach a shipped page.
export const site = {
  name: "Scaffold",
  description: "Next.js starter",
  // Used by lib/format.js for every date, number and price on screen.
  locale: "en-US",
  currency: "USD",
};

export const navigation = [{ title: "Home", href: "/", icon: Home }];
