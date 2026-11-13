export type AuditLogItem = {
  id: string;
  action: string;
  resource: "content" | "media" | "user" | "auth";
  actorUserId: string | null;
  actorEmail: string | null;
  actorRole: "super_admin" | "admin" | null;
  summary: string;
  meta: Record<string, unknown>;
  ip: string | null;
  createdAt: string;
};

export type AuditListResponse = {
  items: AuditLogItem[];
  total: number;
  page: number;
  limit: number;
};

export type AuditListParams = {
  page?: number;
  limit?: number;
  action?: string;
  actor?: string;
  from?: string;
  to?: string;
};
