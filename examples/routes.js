import { ClipboardList, LayoutDashboard, LayoutGrid, Settings, Users, CalendarDays, UserRound } from "lucide-react";

// Navigation used by the example pages only (the real app's lives in config/site.js).
export const businessNav = [
  {
    label: "Business app example",
    items: [
      { title: "Dashboard", href: "/examples/dashboard", icon: LayoutDashboard },
      { title: "Customers", href: "/examples/list", icon: Users },
      { title: "Add customer", href: "/examples/form", icon: ClipboardList },
      { title: "Settings", href: "/examples/settings", icon: Settings },
    ],
  },
  { label: "More", items: [{ title: "All examples", href: "/examples", icon: LayoutGrid }] },
];

export const consumerNav = [
  { title: "Bookings", href: "/examples/bookings", icon: CalendarDays },
  { title: "Profile", href: "/examples/profile", icon: UserRound },
  { title: "Examples", href: "/examples", icon: LayoutGrid },
];

export const siteNav = [
  { title: "Product", href: "/examples/landing", icon: LayoutGrid },
  { title: "Shop", href: "/examples/shop", icon: LayoutGrid },
  { title: "Examples", href: "/examples", icon: LayoutGrid },
];

// The signed-in person in the examples. A real app passes its session user and its
// sign-out call: `user={{ user: { name, email }, onSignOut: logout }}`.
export const sampleUser = {
  user: { name: "Lan Pham", email: "lan@hoalanstudio.vn" },
  onSignOut: () => {},
};
