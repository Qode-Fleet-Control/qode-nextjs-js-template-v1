import { devOnly } from "@/examples/dev-only";
import BookingsExample from "@/examples/BookingsExample";

export default function Page() {
  devOnly();
  return <BookingsExample />;
}
