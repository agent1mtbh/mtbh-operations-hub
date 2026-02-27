import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { DocumentTable } from "@/components/documents/document-table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { documentService } from "@/lib/services/documentService";
import { type DocumentCategory } from "@/types";

export async function CategoryPage({
  title,
  category,
  description
}: {
  title: string;
  category: DocumentCategory;
  description: string;
}): Promise<React.JSX.Element> {
  const docs = await documentService.listDocuments(category).catch(() => null);

  if (!docs) {
    return (
      <Card>
        <CardContent className="flex items-center gap-3 p-6 text-red-600">
          <AlertCircle className="h-5 w-5" />
          <p>Unable to load documents for this category right now.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <div>
          <CardTitle>{title}</CardTitle>
          <p className="text-muted-foreground mt-1 text-sm">{description}</p>
        </div>
        <Button asChild className="bg-[#2563eb] hover:bg-[#1d4ed8]">
          <Link href="/documents/new">New Document</Link>
        </Button>
      </CardHeader>
      <CardContent>
        <DocumentTable documents={docs} />
      </CardContent>
    </Card>
  );
}
