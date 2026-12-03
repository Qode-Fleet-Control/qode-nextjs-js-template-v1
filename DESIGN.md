# DESIGN.md: how screens in this app are built

This app ships a complete design kit: every shadcn/ui component, four page layouts,
colour tokens with light and dark mode, and example pages. **Build every screen from it.** Do not
hand-write a component the kit already has, and do not invent colours, spacing or fonts.

This is a Next.js (App Router) app. Paths below are relative to the repo root.
Routes are folders under `app/` (`app/<route>/page.js`).

## 1. Choose the layout first

The starter's home page (`views/StartPage.jsx`, rendered by `app/page.js`) is deliberately plain: it does not decide
what kind of product this is. **The first UI ticket picks the layout** from the product,
replaces `StartPage` with the real first screen, and wraps the app's pages in that layout.
If the plan went through a screen-design step (Blueprint), its screens decide; this table
is the default when nothing else does.

| The product is... | Layout | File |
|---|---|---|
| An admin tool, internal app, CRM, back office, business software with many sections | Sidebar | `components/layout/sidebar-layout.jsx` |
| A consumer app with 5 sections or fewer (bookings, habits, social, personal finance) | Top bar, tabs at the bottom on phones | `components/layout/top-nav-layout.jsx` |
| Public pages: landing page, shop, blog, docs, portfolio, marketing site | Website: header, full-width sections, footer | `components/layout/site-layout.jsx` |
| One focused task: sign in, sign up, onboarding, checkout, confirmation | Centred | `components/layout/centered-layout.jsx` |

- Do not default to a sidebar and a dashboard. A sidebar is right only for the first row.
  A home page is a dashboard only when the user's first need is numbers at a glance.
- An app may use more than one layout for different areas (a public website + a signed-in
  app + centred sign-in), but each area uses exactly one, chosen once.
- Navigation links for every layout come from `config/site.js`. Add a page = add its
  route (`app/<route>/page.js`) **and** its entry there.
- **Rename the app in the same ticket.** Set `name` (and `description`, `locale`,
  `currency`) in `config/site.js`. "Scaffold" is a placeholder: it must never appear on a
  shipped page (header, footer, sign-in, browser title, which the root layout `app/layout.js` reads from `site.name`).
- **Signed-in apps pass the user to the layout**, never into the page body:
  `<SidebarLayout user={{ user: { name, email }, onSignOut: logout }}>` puts the account
  menu at the foot of the sidebar; `TopNavLayout` takes the same `user` and shows an avatar
  menu in the top bar. `SiteLayout` takes `actions` (Sign in / the main call to action).

## 2. Copy the closest example page

Run `npm run dev` and open `/examples` (also linked from the start page). Every page is a
pattern to copy, grouped by layout. Their routes live in `app/examples/` and answer 404 in a
production build (`examples/dev-only.js`); never link to them from the app.

| You are building | Copy | Layout |
|---|---|---|
| A list of records (table) | `examples/ListExample.jsx` | Sidebar |
| One record | `examples/DetailExample.jsx` | Sidebar |
| Create / edit form | `examples/FormExample.jsx` | Any |
| Settings | `examples/SettingsExample.jsx` | Any |
| Numbers at a glance | `examples/DashboardExample.jsx` | Sidebar |
| A personal list on a phone (cards, not a table) | `examples/BookingsExample.jsx` | Top bar |
| Account / profile | `examples/ProfileExample.jsx` | Top bar |
| Landing page | `examples/LandingExample.jsx` | Website |
| Product or content grid | `examples/ShopExample.jsx` | Website |
| Sign in / sign up | `examples/LoginExample.jsx` | Centred |

Every page that loads data shows **loading, empty and error** states. Use
`LoadingState`, `EmptyState`, `ErrorState` from `components/layout/states.jsx`. See them
live with `/examples/list?state=loading`, `?state=empty`, `?state=error`.

Inside a layout, app pages start with `PageHeader` (title, one-line description, actions
on the right), with at most one primary (filled) button. Website pages are built from
full-width `Section` bands instead. The app's name is `site.name` in `config/site.js`.

## 3. Components

All of `components/ui/*` is installed (about 60 components). Import, never re-create:
`import { Button } from "@/components/ui/button"`.

| Need | Use |
|---|---|
| Action | `Button` (`default` = primary, `outline`, `ghost`, `destructive`, `link`) |
| Text input / long text | `Input`, `InputGroup` (with icon), `Textarea` |
| Choice | `Select` (5+ options), `RadioGroup` (2 to 4), `Checkbox`, `Switch` (on/off setting), `Combobox` (searchable) |
| Form layout | `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `FieldGroup`, `FieldSet` |
| Tabular data | `Table` inside `Card className="py-0"`; numbers right-aligned with `tabular-nums` |
| Status / tag | `Badge` (see `examples/status-badge.jsx` for status colours) |
| Confirm a destructive action | `AlertDialog` |
| Edit in place / side panel | `Dialog` (short), `Sheet` (long), `Drawer` (phone) |
| Menus | `DropdownMenu` (row actions), `Command` (command palette) |
| Feedback | `toast` from `sonner` (success, error), `Alert` (inline, persistent) |
| Loading | `Skeleton` for content, `Spinner` inside a busy button |
| Charts | `ChartContainer` + recharts; colours from `var(--chart-1..5)` |
| Empty screen | `Empty` (via `EmptyState`) |
| Icons | `lucide-react` only |
| Dates, prices, numbers | `formatDate`, `formatDateTime`, `formatRelative`, `formatMoney`, `formatNumber` from `@/lib/format`. Never show a raw ISO date (`2024-03-12`) or a bare `0.00` |
| Account menu | `user` prop of `SidebarLayout` / `TopNavLayout` (see §1) |

The kit is complete because installs are not available to agents: you cannot run
`npx shadcn add` or `npm install`. If something is truly missing, compose it from these
parts and say so in your report.

## 4. Colour, type and spacing

- **Colours come from tokens only**: `bg-background`, `bg-card`, `bg-muted`, `text-foreground`,
  `text-muted-foreground`, `bg-primary`, `text-primary-foreground`, `border-border`,
  `text-destructive`, `text-success`, `text-warning`, `bg-accent`. Never write `#hex`,
  `rgb()`, `oklch()` or palette classes like `bg-blue-500` / `text-gray-600` in a screen.
  Tokens are defined in `styles/tokens.css`; add one there if you genuinely need it.
- **The look is devfab's palette by default**: warm paper page, white cards, burnt-ember
  primary buttons, carbon dark mode. It is one line in `app/globals.css`:
  `@import "../styles/presets/devfab.css"`. Swap it for `neutral.css` (black and white),
  `blue.css`, `green.css` or `orange.css` (or a new preset) to restyle the whole app.
- **One primary (ember) action per view**: one per page header, form or dialog (a landing
  page may repeat its single call to action in several sections). Everything else is
  `outline`, `ghost` or `secondary`. Ember marks the main action and focus, never a large
  background.
- **Dark mode** works automatically when you use tokens. Check both modes (the sun/moon
  button in the top bar).
- **Type scale**: page title `text-2xl font-semibold tracking-tight`; card title via
  `CardTitle`; body `text-sm` or default; secondary text `text-muted-foreground`.
  No other font sizes for headings.
- **Spacing**: Tailwind's scale only (`gap-2/4/6`, `p-4/6`, `space-y-*`). No arbitrary
  values like `p-[13px]` or `mt-[27px]`. Sections on a page are `gap-4` or `gap-6` apart.
- **Radius and shadow** come from the components. Don't add `rounded-*` or `shadow-*` to them.

## 5. Layout and responsiveness

- Design for 390 px wide first, then `sm:` / `md:` / `lg:`. Nothing may scroll sideways
  except a wide table inside its Card.
- Grids collapse to one column on a phone: `grid gap-4 sm:grid-cols-2 lg:grid-cols-3`.
- Hide low-priority table columns on small screens (`hidden md:table-cell`), never squeeze.
- Content width is set by the layout (`max-w-5xl` / `max-w-6xl`). Forms sit in `max-w-2xl`.
- On a phone, show lists as cards (`Item`) rather than a many-column table.

## 6. Accessibility

- Every input has a visible `FieldLabel` with `htmlFor` (placeholder is not a label).
- Icon-only buttons have `aria-label`.
- Invalid fields set `aria-invalid` and show a `FieldError` message.
- Use the right element: `Link` / `<a>` to navigate, `Button` to act.

## 7. Before you report a UI task done

1. `npm run build` passes.
2. The screen uses only kit components and tokens (no raw colours, no hand-made buttons).
3. Loading, empty and error states exist for every data request.
4. It reads well at 390 px and at 1280 px, in light and dark mode.
5. The app's own name is on every page; "Scaffold" appears nowhere.
6. Dates, money and counts go through `@/lib/format`.
7. A landing hero shows the product (screenshot, photo or a kit-built glimpse), not empty space.

## 8. Next.js specifics

- **Server and client components.** Files that use state, effects, context, event handlers
  or Radix carry `"use client"` on line 1 (every layout in `components/layout`, most of
  `components/ui`). A page (`app/**/page.js`) is a server component unless it says
  `"use client"`. A server page may render the layouts and kit components, but it cannot
  pass them functions: nav lists with icons (`NavItem.icon`), `onSignOut`, `onClick`. Put
  those in a `"use client"` file (as `examples/business-layout.jsx` does) or keep the
  default nav from `config/site.js`.
- **Links and the current path** go through `@/lib/router` (`Link`, `usePathname`), a thin
  wrapper over `next/link` and `next/navigation`. The layouts use it; so should pages.
- **Providers** (colour mode, React Query, tooltips, the `sonner` Toaster) are already in
  the root layout (`components/providers.jsx`). Don't add a second Toaster or ThemeProvider.
- **Dark mode** is set before the first paint by a small script in `app/layout.js`
  (localStorage key `theme`), then `components/theme-provider.jsx` takes over. Use
  `useTheme()` from there; `next-themes` is not installed.
- Never read `window`, `document` or `localStorage` while rendering: the page also renders
  on the server. Read them in `useEffect`, an event handler or a query function.
