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
  // Pages render on the server AND in the browser, so dates must be formatted in one
  // fixed zone or the two disagree (hydration errors, dates off by a day). Set this to
  // where your users are, e.g. "Asia/Ho_Chi_Minh".
  timeZone: "UTC",
};

export const navigation = [{ title: "Home", href: "/", icon: Home }];
