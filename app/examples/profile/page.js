import { devOnly } from "@/examples/dev-only";
import ProfileExample from "@/examples/ProfileExample";

export default function Page() {
  devOnly();
  return <ProfileExample />;
}
