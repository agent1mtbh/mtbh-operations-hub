import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminPage(): React.JSX.Element {
  return (
    <AppShell>
      <Card>
        <CardHeader><CardTitle>Admin</CardTitle></CardHeader>
        <CardContent className="text-muted-foreground">Placeholder for future administrative tools.</CardContent>
      </Card>
    </AppShell>
  );
}
