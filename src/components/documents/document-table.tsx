"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpDown, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { type DocumentRecord, type DocumentStatus } from "@/types";
import { CATEGORY_LABELS } from "@/utils/constants";
import { formatDate } from "@/utils/formatters";
import { StatusBadge } from "@/components/documents/status-badge";

type SortKey = "title" | "updatedAt";

export function DocumentTable({ documents }: { documents: DocumentRecord[] }): React.JSX.Element {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<DocumentStatus | "all">("all");
  const [sortKey, setSortKey] = useState<SortKey>("updatedAt");
  const [ascending, setAscending] = useState(false);

  const filtered = useMemo(() => {
    return documents
      .filter((doc) =>
        [doc.title, doc.owner, doc.summary].join(" ").toLowerCase().includes(search.toLowerCase())
      )
      .filter((doc) => (status === "all" ? true : doc.status === status))
      .sort((a, b) => {
        const dir = ascending ? 1 : -1;
        if (sortKey === "title") {
          return a.title.localeCompare(b.title) * dir;
        }
        return (new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime()) * dir;
      });
  }, [ascending, documents, search, sortKey, status]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row">
        <div className="relative w-full md:max-w-sm">
          <Search className="text-muted-foreground absolute top-2.5 left-2 h-4 w-4" />
          <Input className="pl-8" placeholder="Search documents..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select value={status} onValueChange={(value) => setStatus(value as DocumentStatus | "all")}>
          <SelectTrigger className="w-full md:w-40"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="archived">Archived</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" onClick={() => setSortKey(sortKey === "title" ? "updatedAt" : "title")}>
          <ArrowUpDown className="mr-2 h-4 w-4" />
          Sort: {sortKey === "title" ? "Title" : "Updated"}
        </Button>
        <Button variant="ghost" onClick={() => setAscending((prev) => !prev)}>
          {ascending ? "Asc" : "Desc"}
        </Button>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Updated</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((doc) => (
              <TableRow key={doc.id}>
                <TableCell>
                  <Link className="font-medium text-[#2563eb] hover:underline" href={`/documents/${doc.id}`}>
                    {doc.title}
                  </Link>
                </TableCell>
                <TableCell>{CATEGORY_LABELS[doc.category]}</TableCell>
                <TableCell><StatusBadge status={doc.status} /></TableCell>
                <TableCell>{doc.owner}</TableCell>
                <TableCell>{formatDate(doc.updatedAt)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
