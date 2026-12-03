import { Badge } from "@/components/ui/badge";

// Status is shown with a Badge whose colour comes from a token, never a hand-picked colour.
const styles = {
  active: "border-success/30 bg-success/10 text-success",
  trial: "border-warning/30 bg-warning/10 text-warning",
  paused: "",
};

export function StatusBadge({ status }) {
  return (
    <Badge variant="outline" className={styles[status]}>
      {status[0].toUpperCase() + status.slice(1)}
    </Badge>
  );
}
