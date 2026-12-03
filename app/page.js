import StartPage from "@/views/StartPage";

// The first screen. The first UI ticket replaces StartPage with the app's real first
// screen and wraps the app's pages in ONE of the layouts in components/layout
// (see DESIGN.md §1).
export default function Home() {
  return <StartPage />;
}
