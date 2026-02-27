import { CategoryPage } from "@/components/documents/category-page";
import { AppShell } from "@/components/layout/app-shell";

export default async function PoliciesPage(): Promise<React.JSX.Element> {
  return (
    <AppShell>
      <CategoryPage title="Policies" category="policy" description="Governed policy documents and standards." />
    </AppShell>
  );
}
