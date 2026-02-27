import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { documentService } from "@/lib/services/documentService";
import { categoryService } from "@/lib/services/categoryService";

export default async function DashboardPage(): Promise<React.JSX.Element> {
  const [metrics, documents, categories] = await Promise.all([
    documentService.getDashboardMetrics(),
    documentService.listDocuments(),
    Promise.resolve(categoryService.listCategories())
  ]);

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          {metrics.map((metric) => (
            <Card key={metric.label}>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">{metric.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold text-[#2563eb]">{metric.value}</p>
                <p className="text-muted-foreground mt-1 text-xs">{metric.changeText}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="recent">
          <TabsList>
            <TabsTrigger value="recent">Recent Documents</TabsTrigger>
            <TabsTrigger value="categories">By Category</TabsTrigger>
          </TabsList>
          <TabsContent value="recent" className="space-y-2">
            {documents.slice(0, 5).map((doc) => (
              <Card key={doc.id}>
                <CardContent className="flex items-center justify-between py-4">
                  <div>
                    <p className="font-medium">{doc.title}</p>
                    <p className="text-muted-foreground text-sm">{doc.summary}</p>
                  </div>
                  <Link className="text-sm text-[#2563eb] hover:underline" href={`/documents/${doc.id}`}>
                    View
                  </Link>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
          <TabsContent value="categories" className="grid gap-4 md:grid-cols-3">
            {categories.map((category) => (
              <Card key={category.value}>
                <CardHeader>
                  <CardTitle className="text-base">{category.label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Link
                    className="text-sm text-[#2563eb] hover:underline"
                    href={`/${category.value === "download" ? "downloads" : `${category.value}s`.replace("governances", "governance").replace("controls", "controls")}`}
                  >
                    Open section
                  </Link>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
}
