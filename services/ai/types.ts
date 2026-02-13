export interface Citation {
  title: string;
  url: string;
  lastUpdatedAt: Date;
  confidence: "HIGH" | "MEDIUM" | "LOW";
}

export interface SuggestedAction {
  type: "CREATE_TASK" | "ADD_CALENDAR_EVENT" | "REQUEST_DOCUMENT" | "OPEN_UPGRADE";
  payload: Record<string, unknown>;
}

export interface ChatResponse {
  reply: string;
  citations: Citation[];
  suggestedActions: SuggestedAction[];
}

export interface DocumentSummary {
  summary: string;
  keyFields: Record<string, string>;
  citations: Citation[];
}

export interface NoticeAnalysis {
  plainSummary: string;
  riskLevel: "LOW" | "MEDIUM" | "HIGH";
  deadlines: string[];
  requiredDocs: string[];
  draftReply: string;
  citations: Citation[];
  suggestedTasks: Array<{
    title: string;
    description: string;
    priority: "LOW" | "MEDIUM" | "HIGH";
    dueDate: Date;
  }>;
}

export interface CompliancePlan {
  requirements: Array<{
    catalogItemId: string;
    status: "ACTIVE" | "MAYBE" | "NOT_APPLICABLE";
    reasoning: string;
  }>;
  reasoning: string;
  citations: Citation[];
}

export interface UpdateSummary {
  affects: "YES" | "NO" | "MAYBE";
  impactSummary: string;
  actions: Array<{
    title: string;
    description: string;
    priority: "LOW" | "MEDIUM" | "HIGH";
  }>;
  citations: Citation[];
}

export interface FilingPack {
  packHtml: string;
  packPdfPath?: string;
  warnings: string[];
  citations: Citation[];
}

export interface AIProvider {
  chat(params: {
    threadId?: string;
    workspaceId: string;
    entityId?: string;
    message: string;
    context?: Record<string, unknown>;
  }): Promise<ChatResponse>;

  summarizeDocument(documentId: string): Promise<DocumentSummary>;

  analyzeNotice(noticeId: string): Promise<NoticeAnalysis>;

  generateCompliancePlan(entityId: string): Promise<CompliancePlan>;

  summarizeUpdate(updateId: string, entityId: string): Promise<UpdateSummary>;

  generateFilingPack(
    entityId: string,
    filingType: string,
    inputs: Record<string, unknown>
  ): Promise<FilingPack>;
}
