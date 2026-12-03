"use client";
import { SidebarLayout } from "@/components/layout/sidebar-layout";
import { businessNav, sampleUser } from "./routes";

// The business-app example pages (dashboard, list, detail, form, settings) share one
// sidebar layout; the other examples bring their own layout inside the page.
// A signed-in app passes its real user and sign-out handler the same way.
export function Business({ children }) {
  return (
    <SidebarLayout groups={businessNav} user={sampleUser}>
      {children}
    </SidebarLayout>
  );
}
