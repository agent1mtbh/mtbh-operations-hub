import { DocumentRecord } from "@/types";

export const mockDocuments: DocumentRecord[] = [
  {
    id: "1",
    title: "Incident Response Policy",
    category: "policy",
    status: "active",
    version: "v2.1",
    owner: "Operations",
    tags: ["security", "incident"],
    summary: "Defines response timelines and escalation paths.",
    markdownContent: "# Incident Response Policy\n\n## Purpose\nProvide a clear process for incident handling.",
    createdAt: "2026-01-10T12:00:00.000Z",
    updatedAt: "2026-02-10T12:00:00.000Z"
  },
  {
    id: "2",
    title: "Change Management SOP",
    category: "sop",
    status: "active",
    version: "v1.4",
    owner: "Compliance",
    tags: ["change", "approvals"],
    summary: "Step-by-step change workflow and evidence controls.",
    markdownContent: "# Change Management SOP\n\n1. Request\n2. Review\n3. Approve\n4. Deploy",
    createdAt: "2026-01-05T12:00:00.000Z",
    updatedAt: "2026-02-16T12:00:00.000Z"
  },
  {
    id: "3",
    title: "Vendor Risk Template",
    category: "template",
    status: "draft",
    version: "v0.9",
    owner: "Risk",
    tags: ["vendor", "assessment"],
    summary: "Reusable questionnaire template for vendor onboarding.",
    markdownContent: "# Vendor Risk Template\n\n- Criticality\n- Data Access\n- Controls",
    createdAt: "2026-02-01T12:00:00.000Z",
    updatedAt: "2026-02-20T12:00:00.000Z"
  }
];
