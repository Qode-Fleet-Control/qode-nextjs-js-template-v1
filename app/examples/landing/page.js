import { devOnly } from "@/examples/dev-only";
import LandingExample from "@/examples/LandingExample";

export default function Page() {
  devOnly();
  return <LandingExample />;
}
