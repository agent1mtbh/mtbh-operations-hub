import { CategoryPage } from "@/components/documents/category-page";
import { AppShell } from "@/components/layout/app-shell";

export default async function ControlsPage(): Promise<React.JSX.Element> {
  return (
    <AppShell>
      <CategoryPage title="Controls" category="control" description="Control definitions and test evidence references." />
    </AppShell>
  );
}
