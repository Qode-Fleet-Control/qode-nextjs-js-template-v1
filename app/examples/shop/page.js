import { devOnly } from "@/examples/dev-only";
import ShopExample from "@/examples/ShopExample";

export default function Page() {
  devOnly();
  return <ShopExample />;
}
