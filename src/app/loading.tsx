import { Card, CardContent } from "@/components/ui/card";

export default function Loading(): React.JSX.Element {
  return (
    <div className="p-6">
      <Card>
        <CardContent className="p-6 text-sm text-muted-foreground">Loading operations hub...</CardContent>
      </Card>
    </div>
  );
}
