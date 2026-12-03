import { devOnly } from "@/examples/dev-only";
import { Business } from "@/examples/business-layout";
import DashboardExample from "@/examples/DashboardExample";

export default function Page() {
  devOnly();
  return (
    <Business>
      <DashboardExample />
    </Business>
  );
}
