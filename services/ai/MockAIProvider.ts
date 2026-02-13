import { prisma } from "@/lib/prisma";
import type {
  AIProvider,
  ChatResponse,
  Citation,
  CompliancePlan,
  DocumentSummary,
  FilingPack,
  NoticeAnalysis,
  SuggestedAction,
  UpdateSummary,
} from "./types";

export class MockAIProvider implements AIProvider {
  private async findCitations(
    query: string,
    country?: string,
    category?: string
  ): Promise<Citation[]> {
    const items = await prisma.complianceCatalogItem.findMany({
      where: {
        ...(country && { country }),
        ...(category && { category }),
        OR: [
          { title: { contains: query, mode: "insensitive" } },
          { plainSummary: { contains: query, mode: "insensitive" } },
        ],
      },
      take: 3,
    });

    return items.map((item) => ({
      title: item.title,
      url: item.sourceUrl || "https://example.com/demo-source",
      lastUpdatedAt: item.lastUpdatedAt,
      confidence: "MEDIUM" as const,
    }));
  }

  async chat(params: {
    threadId?: string;
    workspaceId: string;
    entityId?: string;
    message: string;
    context?: Record<string, unknown>;
  }): Promise<ChatResponse> {
    const { message, entityId } = params;
    const lowerMessage = message.toLowerCase();

    let reply = "";
    let suggestedActions: SuggestedAction[] = [];

    // Template-based responses
    if (lowerMessage.includes("gst") || lowerMessage.includes("vat")) {
      reply = `Based on your query about ${lowerMessage.includes("gst") ? "GST" : "VAT"}, here's what you need to know:

**DEMO Guidance Only - Not Legal/Tax Advice**

${lowerMessage.includes("gst") ? "GST (Goods and Services Tax)" : "VAT (Value Added Tax)"} is a consumption tax that applies to most goods and services. For businesses, you typically need to:

1. Register for ${lowerMessage.includes("gst") ? "GST" : "VAT"} if your revenue exceeds the threshold
2. File regular returns (monthly/quarterly depending on your jurisdiction)
3. Maintain proper documentation of all transactions
4. Pay any tax due by the specified deadlines

In this demo, you can track your compliance requirements, upload documents, and get AI-powered summaries. Remember: This is demo guidance only and not a substitute for professional tax advice.`;
    } else if (lowerMessage.includes("due") || lowerMessage.includes("next")) {
      reply = `Here's what's coming up for your business:

**Upcoming Deadlines (DEMO):**
- Review your calendar for specific due dates
- Check your tasks for pending items
- Monitor notices for response deadlines

**Recommended Actions:**
1. Review your Compliance Plan to see all applicable requirements
2. Check the Calendar for upcoming events
3. Review Tasks for items that need attention
4. Check Notices for any open items requiring response

This is demo guidance only. Always consult with a qualified professional for actual compliance deadlines.`;
      suggestedActions.push({
        type: "CREATE_TASK",
        payload: { title: "Review upcoming deadlines", priority: "HIGH" },
      });
    } else if (lowerMessage.includes("notice") || lowerMessage.includes("query")) {
      reply = `When you receive a notice or query from tax authorities:

**DEMO Guidance Only - Not Legal Advice**

1. **Don't Panic**: Most notices are routine clarifications
2. **Review Carefully**: Read the notice thoroughly and understand what's being asked
3. **Gather Documents**: Collect all relevant documents mentioned in the notice
4. **Respond Timely**: Ensure you respond before the deadline
5. **Seek Professional Help**: For complex matters, consult a tax professional

In this demo, you can upload notices, get AI-powered analysis, and generate draft responses. Use the Notices module to manage all your notices.`;
    } else {
      reply = `I'm your AI Compliance Copilot (DEMO). I can help you with:

- Understanding compliance requirements for your business
- Analyzing notices and queries from authorities
- Summarizing documents
- Creating compliance plans
- Generating filing packs
- Answering questions about tax, labor, and corporate compliance

**Important**: This is demo guidance only. All information provided is for demonstration purposes and should not be considered legal, tax, or professional advice. Always consult with qualified professionals for actual compliance matters.

What would you like to know more about?`;
    }

    const citations = await this.findCitations(message);
    if (entityId) {
      const entity = await prisma.businessEntity.findUnique({
        where: { id: entityId },
      });
      if (entity) {
        const countryCitations = await this.findCitations(message, entity.country);
        citations.push(...countryCitations.slice(0, 2));
      }
    }

    return {
      reply,
      citations: citations.slice(0, 3),
      suggestedActions,
    };
  }

  async summarizeDocument(documentId: string): Promise<DocumentSummary> {
    const doc = await prisma.document.findUnique({
      where: { id: documentId },
    });

    if (!doc) {
      throw new Error("Document not found");
    }

    const citations = await this.findCitations(doc.docType);

    return {
      summary: `**DEMO Document Summary**

This ${doc.docType} document (${doc.originalName}) contains information relevant to your compliance requirements. 

**Key Information:**
- Document Type: ${doc.docType}
- Uploaded: ${doc.createdAt.toLocaleDateString()}
- Size: ${(doc.sizeBytes / 1024).toFixed(2)} KB

**Note**: This is a demo summary. In a production system, AI would extract specific fields, dates, amounts, and other relevant data from the document content.

**Important**: This is demo guidance only. Not legal/tax advice.`,
      keyFields: {
        "Document Type": doc.docType,
        "File Name": doc.originalName,
        "Upload Date": doc.createdAt.toLocaleDateString(),
      },
      citations,
    };
  }

  async analyzeNotice(noticeId: string): Promise<NoticeAnalysis> {
    const notice = await prisma.notice.findUnique({
      where: { id: noticeId },
      include: { entity: true },
    });

    if (!notice) {
      throw new Error("Notice not found");
    }

    const citations = await this.findCitations(
      notice.title,
      notice.entity?.country
    );

    const riskLevel: "LOW" | "MEDIUM" | "HIGH" =
      (notice.aiRiskLevel as "LOW" | "MEDIUM" | "HIGH") || "MEDIUM";

    return {
      plainSummary: notice.aiSummary || `**DEMO Notice Analysis**

This notice from ${notice.authorityDemo} requires your attention. The notice relates to ${notice.title} and was received on ${notice.receivedDate.toLocaleDateString()}.

**Response Deadline**: ${notice.responseDueDateDemo.toLocaleDateString()}

**Note**: This is a demo analysis. In production, AI would analyze the actual notice content and provide detailed insights.

**Important**: This is demo guidance only. Not legal/tax advice.`,
      riskLevel,
      deadlines: [
        `Response due: ${notice.responseDueDateDemo.toLocaleDateString()}`,
      ],
      requiredDocs: [
        "Supporting invoices",
        "Relevant tax returns",
        "Bank statements (if applicable)",
      ],
      draftReply: `**DEMO Draft Reply - Not for Actual Use**

Subject: Response to ${notice.title}

Dear ${notice.authorityDemo},

This is a DEMO draft response. In production, AI would generate a proper response based on the notice content and your business records.

[Your response would be inserted here]

**Important**: This is demo guidance only. Always have a qualified professional review and approve any response to authorities before submission.`,
      citations,
      suggestedTasks: [
        {
          title: `Respond to ${notice.title}`,
          description: "Prepare and submit response to notice",
          priority: "HIGH",
          dueDate: notice.responseDueDateDemo,
        },
        {
          title: "Gather supporting documents",
          description: "Collect all documents mentioned in the notice",
          priority: "MEDIUM",
          dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        },
      ],
    };
  }

  async generateCompliancePlan(entityId: string): Promise<CompliancePlan> {
    const entity = await prisma.businessEntity.findUnique({
      where: { id: entityId },
      include: { workspace: true },
    });

    if (!entity) {
      throw new Error("Entity not found");
    }

    const catalogItems = await prisma.complianceCatalogItem.findMany({
      where: { country: entity.country },
    });

    const citations: Citation[] = catalogItems.slice(0, 5).map((item) => ({
      title: item.title,
      url: item.sourceUrl || "https://example.com/demo-source",
      lastUpdatedAt: item.lastUpdatedAt,
      confidence: "HIGH" as const,
    }));

    // Simple logic: mark items as ACTIVE based on entity characteristics
    const requirements = catalogItems.map((item) => {
      let status: "ACTIVE" | "MAYBE" | "NOT_APPLICABLE" = "MAYBE";
      let reasoning = "Requires further review based on your business profile.";

      // Simple demo logic
      if (item.category === "TAX") {
        status = "ACTIVE";
        reasoning = `Tax compliance requirements typically apply to businesses in ${entity.country}.`;
      } else if (item.category === "LABOR" && entity.employeeCount > 0) {
        status = "ACTIVE";
        reasoning = `Labor compliance applies as you have ${entity.employeeCount} employees.`;
      } else if (item.category === "CORPORATE") {
        status = "ACTIVE";
        reasoning = `Corporate compliance requirements apply to ${entity.entityType} entities.`;
      }

      return {
        catalogItemId: item.id,
        status,
        reasoning,
      };
    });

    return {
      requirements,
      reasoning: `**DEMO Compliance Plan for ${entity.name}**

Based on your business profile:
- Country: ${entity.country}
- Entity Type: ${entity.entityType}
- Industry: ${entity.industry}
- Employees: ${entity.employeeCount}
- Revenue Band: ${entity.revenueBand}

This plan identifies ${requirements.filter((r) => r.status === "ACTIVE").length} active requirements, ${requirements.filter((r) => r.status === "MAYBE").length} items requiring review, and ${requirements.filter((r) => r.status === "NOT_APPLICABLE").length} items that may not apply.

**Important**: This is demo guidance only. Not legal/tax advice. Always consult with qualified professionals for actual compliance planning.`,
      citations,
    };
  }

  async summarizeUpdate(
    updateId: string,
    entityId: string
  ): Promise<UpdateSummary> {
    const update = await prisma.regUpdate.findUnique({
      where: { id: updateId },
    });
    const entity = await prisma.businessEntity.findUnique({
      where: { id: entityId },
    });

    if (!update || !entity) {
      throw new Error("Update or entity not found");
    }

    const affects: "YES" | "NO" | "MAYBE" =
      update.country === entity.country ? "YES" : "MAYBE";

    const citations = await this.findCitations(update.title, update.country);

    return {
      affects,
      impactSummary: `**DEMO Update Impact Analysis**

This regulatory update from ${update.country} ${affects === "YES" ? "directly affects" : "may affect"} your business entity ${entity.name}.

**Summary**: ${update.summaryPlain}

**Effective Date (DEMO)**: ${update.effectiveDateDemo.toLocaleDateString()}

**Note**: This is a demo analysis. In production, AI would analyze the update in detail and provide specific impact assessment.

**Important**: This is demo guidance only. Not legal/tax advice.`,
      actions: [
        {
          title: "Review regulatory update details",
          description: "Read the full update and understand implications",
          priority: "HIGH",
        },
        {
          title: "Assess impact on current processes",
          description: "Determine if any changes are needed to your compliance processes",
          priority: "MEDIUM",
        },
      ],
      citations,
    };
  }

  async generateFilingPack(
    entityId: string,
    filingType: string,
    inputs: Record<string, unknown>
  ): Promise<FilingPack> {
    const entity = await prisma.businessEntity.findUnique({
      where: { id: entityId },
    });

    if (!entity) {
      throw new Error("Entity not found");
    }

    const citations = await this.findCitations(filingType, entity.country);

    const packHtml = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>DEMO Filing Pack - ${filingType}</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 40px; max-width: 800px; margin: 0 auto; }
    h1 { color: #1a1a1a; border-bottom: 2px solid #0066cc; padding-bottom: 10px; }
    .warning { background: #fff3cd; border: 1px solid #ffc107; padding: 15px; margin: 20px 0; border-radius: 4px; }
    .section { margin: 30px 0; }
    .field { margin: 10px 0; }
    .label { font-weight: bold; color: #555; }
    .value { margin-left: 10px; }
  </style>
</head>
<body>
  <div class="warning">
    <strong>⚠️ DEMO FILING PACK - NOT FOR ACTUAL USE</strong><br>
    This is a demonstration filing pack generated for testing purposes only. 
    Do not use this for actual tax filing or compliance submissions.
  </div>
  
  <h1>Filing Pack: ${filingType}</h1>
  
  <div class="section">
    <h2>Entity Information</h2>
    <div class="field"><span class="label">Entity Name:</span><span class="value">${entity.name}</span></div>
    <div class="field"><span class="label">Country:</span><span class="value">${entity.country}</span></div>
    <div class="field"><span class="label">Entity Type:</span><span class="value">${entity.entityType}</span></div>
    <div class="field"><span class="label">Tax IDs:</span><span class="value">${entity.taxIds}</span></div>
  </div>
  
  <div class="section">
    <h2>Filing Details</h2>
    <div class="field"><span class="label">Filing Type:</span><span class="value">${filingType}</span></div>
    <div class="field"><span class="label">Generated On:</span><span class="value">${new Date().toLocaleString()}</span></div>
  </div>
  
  <div class="section">
    <h2>Important Notice</h2>
    <p><strong>This is demo guidance only. Not legal/tax advice.</strong></p>
    <p>In a production system, this filing pack would contain:</p>
    <ul>
      <li>Actual data extracted from your documents</li>
      <li>Calculated tax amounts and summaries</li>
      <li>Formatted forms ready for submission</li>
      <li>Validation checks and error reports</li>
    </ul>
    <p>Always consult with qualified professionals before submitting any actual filings.</p>
  </div>
  
  <div class="section">
    <h2>Citations</h2>
    <ul>
      ${citations.map((c) => `<li><a href="${c.url}">${c.title}</a></li>`).join("")}
    </ul>
  </div>
</body>
</html>`;

    return {
      packHtml,
      warnings: [
        "This is a DEMO filing pack and should not be used for actual submissions",
        "All data shown is for demonstration purposes only",
        "Always verify information with qualified professionals",
      ],
      citations,
    };
  }
}
