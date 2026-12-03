import { devOnly } from "@/examples/dev-only";
import LoginExample from "@/examples/LoginExample";

export default function Page() {
  devOnly();
  return <LoginExample />;
}
