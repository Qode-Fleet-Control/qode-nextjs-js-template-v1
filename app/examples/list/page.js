import { devOnly } from "@/examples/dev-only";
import { Business } from "@/examples/business-layout";
import ListExample from "@/examples/ListExample";

export default function Page() {
  devOnly();
  return (
    <Business>
      <ListExample />
    </Business>
  );
}
