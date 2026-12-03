import { devOnly } from "@/examples/dev-only";
import ExamplesIndex from "@/examples/ExamplesIndex";

export default function Page() {
  devOnly();
  return <ExamplesIndex />;
}
