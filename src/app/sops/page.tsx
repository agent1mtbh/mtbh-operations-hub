import { CategoryPage } from "@/components/documents/category-page";
import { AppShell } from "@/components/layout/app-shell";

export default async function SopsPage(): Promise<React.JSX.Element> {
  return (
    <AppShell>
      <CategoryPage title="SOPs" category="sop" description="Operational runbooks and procedures." />
    </AppShell>
  );
}
