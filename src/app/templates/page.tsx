import { CategoryPage } from "@/components/documents/category-page";
import { AppShell } from "@/components/layout/app-shell";

export default async function TemplatesPage(): Promise<React.JSX.Element> {
  return (
    <AppShell>
      <CategoryPage title="Templates" category="template" description="Reusable templates for program execution." />
    </AppShell>
  );
}
