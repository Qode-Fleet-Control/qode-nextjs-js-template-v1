import { devOnly } from "@/examples/dev-only";
import { Business } from "@/examples/business-layout";
import SettingsExample from "@/examples/SettingsExample";

export default function Page() {
  devOnly();
  return (
    <Business>
      <SettingsExample />
    </Business>
  );
}
