import { AppShell } from "@/components/layout/app-shell";
import { CreateDocumentForm } from "@/components/documents/create-document-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NewDocumentPage(): React.JSX.Element {
  return (
    <AppShell>
      <Card>
        <CardHeader>
          <CardTitle>Create Document</CardTitle>
        </CardHeader>
        <CardContent>
          <CreateDocumentForm />
        </CardContent>
      </Card>
    </AppShell>
  );
}
