import { CategoryPage } from "@/components/documents/category-page";
import { AppShell } from "@/components/layout/app-shell";

export default async function DownloadsPage(): Promise<React.JSX.Element> {
  return (
    <AppShell>
      <CategoryPage title="Downloads" category="download" description="Published files ready for distribution." />
    </AppShell>
  );
}
