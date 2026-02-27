import { Badge } from "@/components/ui/badge";
import { type DocumentStatus } from "@/types";

const variantMap: Record<DocumentStatus, "default" | "secondary" | "outline"> = {
  active: "default",
  draft: "secondary",
  archived: "outline"
};

export function StatusBadge({ status }: { status: DocumentStatus }): React.JSX.Element {
  return (
    <Badge variant={variantMap[status]} className="capitalize">
      {status}
    </Badge>
  );
}
