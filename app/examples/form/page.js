import { devOnly } from "@/examples/dev-only";
import { Business } from "@/examples/business-layout";
import FormExample from "@/examples/FormExample";

export default function Page() {
  devOnly();
  return (
    <Business>
      <FormExample />
    </Business>
  );
}
