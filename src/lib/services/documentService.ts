import { mockDocuments } from "@/lib/mockData";
import { supabase } from "@/lib/supabaseClient";
import {
  type CreateDocumentPayload,
  type DashboardMetric,
  type DocumentCategory,
  type DocumentRecord
} from "@/types";

const TABLE = "documents";

interface SupabaseDocumentRow {
  id: string;
  title: string;
  category: DocumentCategory;
  status: DocumentRecord["status"];
  version: string;
  owner: string;
  tags: string[];
  summary: string;
  markdown_content: string;
  file_path: string | null;
  created_at: string;
  updated_at: string;
}

const mapRowToDocument = (row: SupabaseDocumentRow): DocumentRecord => ({
  id: row.id,
  title: row.title,
  category: row.category,
  status: row.status,
  version: row.version,
  owner: row.owner,
  tags: row.tags,
  summary: row.summary,
  markdownContent: row.markdown_content,
  filePath: row.file_path ?? undefined,
  createdAt: row.created_at,
  updatedAt: row.updated_at
});

const sortByNewest = (docs: DocumentRecord[]): DocumentRecord[] =>
  [...docs].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );

export const documentService = {
  async listDocuments(category?: DocumentCategory): Promise<DocumentRecord[]> {
    if (!supabase) {
      return sortByNewest(
        category
          ? mockDocuments.filter((doc) => doc.category === category)
          : mockDocuments
      );
    }

    let query = supabase
      .from(TABLE)
      .select("*")
      .order("updated_at", { ascending: false });

    if (category) {
      query = query.eq("category", category);
    }

    const { data, error } = await query;
    if (error) {
      throw new Error(`Unable to fetch documents: ${error.message}`);
    }

    return ((data as SupabaseDocumentRow[]) ?? []).map(mapRowToDocument);
  },

  async getDocumentById(id: string): Promise<DocumentRecord | null> {
    if (!supabase) {
      return mockDocuments.find((doc) => doc.id === id) ?? null;
    }

    const { data, error } = await supabase
      .from(TABLE)
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      return null;
    }

    return mapRowToDocument(data as SupabaseDocumentRow);
  },

  async createDocument(
    payload: CreateDocumentPayload & { filePath?: string }
  ): Promise<void> {
    const now = new Date().toISOString();
    const row: DocumentRecord = {
      id: crypto.randomUUID(),
      title: payload.title,
      category: payload.category,
      status: payload.status,
      version: payload.version,
      owner: payload.owner,
      tags: payload.tags,
      summary: payload.summary,
      markdownContent: payload.markdownContent,
      filePath: payload.filePath,
      createdAt: now,
      updatedAt: now
    };

    if (!supabase) {
      mockDocuments.unshift(row);
      return;
    }

    const { error } = await supabase.from(TABLE).insert({
      id: row.id,
      title: row.title,
      category: row.category,
      status: row.status,
      version: row.version,
      owner: row.owner,
      tags: row.tags,
      summary: row.summary,
      markdown_content: row.markdownContent,
      file_path: row.filePath,
      created_at: row.createdAt,
      updated_at: row.updatedAt
    });
    if (error) {
      throw new Error(`Unable to create document: ${error.message}`);
    }
  },

  async getDashboardMetrics(): Promise<DashboardMetric[]> {
    const docs = await this.listDocuments();

    const active = docs.filter((d) => d.status === "active").length;
    const drafts = docs.filter((d) => d.status === "draft").length;

    return [
      {
        label: "Total Documents",
        value: docs.length,
        changeText: "Across all categories"
      },
      {
        label: "Active Documents",
        value: active,
        changeText: "Production-ready"
      },
      {
        label: "Draft Documents",
        value: drafts,
        changeText: "Pending review"
      }
    ];
  }
};
