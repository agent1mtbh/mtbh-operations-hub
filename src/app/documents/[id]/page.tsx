import ReactMarkdown from "react-markdown";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { StatusBadge } from "@/components/documents/status-badge";
import { documentService } from "@/lib/services/documentService";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatDate } from "@/utils/formatters";

export default async function DocumentDetailPage({ params }: { params: Promise<{ id: string }> }): Promise<React.JSX.Element> {
  const { id } = await params;
  const document = await documentService.getDocumentById(id);

  if (!document) {
    notFound();
  }

  return (
    <AppShell>
      <div className="space-y-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbPage>{document.title}</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>{document.title}</CardTitle>
              <StatusBadge status={document.status} />
            </div>
            <p className="text-muted-foreground text-sm">Owner: {document.owner} • Version: {document.version} • Updated: {formatDate(document.updatedAt)}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm">{document.summary}</p>
            <Separator />
            <article className="prose prose-sm max-w-none">
              <ReactMarkdown>{document.markdownContent}</ReactMarkdown>
            </article>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
