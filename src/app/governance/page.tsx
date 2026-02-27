import { CategoryPage } from "@/components/documents/category-page";
import { AppShell } from "@/components/layout/app-shell";

export default async function GovernancePage(): Promise<React.JSX.Element> {
  return (
    <AppShell>
      <CategoryPage title="Governance" category="governance" description="Committee artifacts and policy governance records." />
    </AppShell>
  );
}
