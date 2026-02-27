export type DocumentCategory =
  | "policy"
  | "sop"
  | "template"
  | "governance"
  | "control"
  | "download";

export type DocumentStatus = "draft" | "active" | "archived";

export interface DocumentRecord {
  id: string;
  title: string;
  category: DocumentCategory;
  status: DocumentStatus;
  version: string;
  owner: string;
  tags: string[];
  summary: string;
  markdownContent: string;
  filePath?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardMetric {
  label: string;
  value: number;
  changeText: string;
}

export interface DocumentFilters {
  search: string;
  status: DocumentStatus | "all";
  category: DocumentCategory | "all";
}

export interface CreateDocumentPayload {
  title: string;
  category: DocumentCategory;
  status: DocumentStatus;
  version: string;
  owner: string;
  tags: string[];
  summary: string;
  markdownContent: string;
  file?: File;
}
