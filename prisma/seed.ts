import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Clear existing data
  await prisma.contactLead.deleteMany();
  await prisma.usageCounter.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.integrationConnection.deleteMany();
  await prisma.chatMessage.deleteMany();
  await prisma.chatThread.deleteMany();
  await prisma.updateImpact.deleteMany();
  await prisma.regUpdate.deleteMany();
  await prisma.notice.deleteMany();
  await prisma.document.deleteMany();
  await prisma.taskChecklistItem.deleteMany();
  await prisma.task.deleteMany();
  await prisma.calendarEvent.deleteMany();
  await prisma.entityRequirement.deleteMany();
  await prisma.complianceCatalogItem.deleteMany();
  await prisma.businessEntity.deleteMany();
  await prisma.workspaceMember.deleteMany();
  await prisma.workspaceOwner.deleteMany();
  await prisma.workspace.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("Demo@123", 10);

  // Create users
  const admin = await prisma.user.create({
    data: {
      name: "Admin User",
      email: "admin@complywise.demo",
      passwordHash,
      role: "ADMIN",
    },
  });

  const ownerBharat = await prisma.user.create({
    data: {
      name: "Bharat Owner",
      email: "owner@bharatbazaar.demo",
      passwordHash,
      role: "USER",
    },
  });

  const accountantSharma = await prisma.user.create({
    data: {
      name: "Sharma Accountant",
      email: "accountant@sharmaco.demo",
      passwordHash,
      role: "USER",
    },
  });

  const ownerDesert = await prisma.user.create({
    data: {
      name: "Desert Owner",
      email: "owner@desertdunes.demo",
      passwordHash,
      role: "USER",
    },
  });

  // Create workspaces and ownership
  const workspaceA = await prisma.workspace.create({
    data: {
      name: "BharatBazaar Retail Pvt Ltd",
      plan: "STARTER",
    },
  });
  await prisma.workspaceOwner.create({
    data: { workspaceId: workspaceA.id, userId: ownerBharat.id },
  });

  const workspaceB = await prisma.workspace.create({
    data: {
      name: "DesertDunes Trading LLC",
      plan: "FREE",
    },
  });
  await prisma.workspaceOwner.create({
    data: { workspaceId: workspaceB.id, userId: ownerDesert.id },
  });

  // Create workspace members
  await prisma.workspaceMember.create({
    data: {
      workspaceId: workspaceA.id,
      userId: ownerBharat.id,
      memberRole: "OWNER",
    },
  });

  await prisma.workspaceMember.create({
    data: {
      workspaceId: workspaceA.id,
      userId: accountantSharma.id,
      memberRole: "ACCOUNTANT",
    },
  });

  await prisma.workspaceMember.create({
    data: {
      workspaceId: workspaceB.id,
      userId: ownerDesert.id,
      memberRole: "OWNER",
    },
  });

  // Create business entities
  const entityA1 = await prisma.businessEntity.create({
    data: {
      workspaceId: workspaceA.id,
      name: "BharatBazaar Retail Pvt Ltd",
      country: "INDIA",
      region: "Maharashtra",
      entityType: "PVT_LTD",
      industry: "E-commerce Retail",
      revenueBand: "₹3Cr–₹5Cr",
      employeeCount: 12,
      taxIds: JSON.stringify({
        GSTIN: "27AAACB1234F1Z5",
        PAN: "AAACB1234F",
      }),
      simpleMode: true,
    },
  });

  const entityB1 = await prisma.businessEntity.create({
    data: {
      workspaceId: workspaceB.id,
      name: "DesertDunes Trading LLC",
      country: "UAE",
      region: "Dubai",
      entityType: "LLC",
      industry: "Import & Wholesale (Consumer Goods)",
      revenueBand: "AED 5M–AED 8M",
      employeeCount: 25,
      taxIds: JSON.stringify({
        TRN: "100123456700003",
      }),
      simpleMode: true,
    },
  });

  // Create compliance catalog items
  const catalogItems = [
    // India
    {
      country: "INDIA",
      title: "DEMO: GST Monthly Return (GSTR-3B)",
      category: "TAX",
      plainSummary:
        "Monthly GST return filing requirement. Businesses registered under GST must file GSTR-3B every month by the 20th of the following month. This return summarizes your sales, purchases, and tax liability.",
      applicabilityHints: JSON.stringify({ minRevenue: 0 }),
      frequency: "MONTHLY",
      dueRuleDemo: "DEMO: due by 20th of next month",
      sourceTitle: "DEMO: GST Portal Guidelines",
      sourceUrl: "https://example.com/demo-source/gst-gstr3b",
      lastUpdatedAt: new Date(),
    },
    {
      country: "INDIA",
      title: "DEMO: GST Sales Summary Reconciliation",
      category: "TAX",
      plainSummary:
        "Reconciliation of sales data with GST returns. Ensures consistency between your books and filed returns.",
      applicabilityHints: JSON.stringify({ minRevenue: 0 }),
      frequency: "MONTHLY",
      dueRuleDemo: "DEMO: due by 20th of next month",
      sourceTitle: "DEMO: GST Compliance Guide",
      sourceUrl: "https://example.com/demo-source/gst-reconciliation",
      lastUpdatedAt: new Date(),
    },
    {
      country: "INDIA",
      title: "DEMO: TDS Deposit",
      category: "TAX",
      plainSummary:
        "Tax Deducted at Source (TDS) must be deposited with the government by the 7th of the following month. TDS applies when you make certain payments like salaries, rent, professional fees, etc.",
      applicabilityHints: JSON.stringify({ minEmployees: 0 }),
      frequency: "MONTHLY",
      dueRuleDemo: "DEMO: due by 7th of next month",
      sourceTitle: "DEMO: TDS Guidelines",
      sourceUrl: "https://example.com/demo-source/tds-deposit",
      lastUpdatedAt: new Date(),
    },
    {
      country: "INDIA",
      title: "DEMO: PF Contribution Deposit",
      category: "LABOR",
      plainSummary:
        "Employees' Provident Fund (PF) contributions must be deposited monthly. Both employer and employee contribute a percentage of salary to the PF account.",
      applicabilityHints: JSON.stringify({ minEmployees: 1 }),
      frequency: "MONTHLY",
      dueRuleDemo: "DEMO: due by 15th of next month",
      sourceTitle: "DEMO: EPFO Guidelines",
      sourceUrl: "https://example.com/demo-source/pf-contribution",
      lastUpdatedAt: new Date(),
    },
    {
      country: "INDIA",
      title: "DEMO: ESI Contribution Deposit",
      category: "LABOR",
      plainSummary:
        "Employees' State Insurance (ESI) contributions for health insurance must be deposited monthly. Applies to businesses with 10+ employees in certain industries.",
      applicabilityHints: JSON.stringify({ minEmployees: 10 }),
      frequency: "MONTHLY",
      dueRuleDemo: "DEMO: due by 15th of next month",
      sourceTitle: "DEMO: ESIC Guidelines",
      sourceUrl: "https://example.com/demo-source/esi-contribution",
      lastUpdatedAt: new Date(),
    },
    {
      country: "INDIA",
      title: "DEMO: MCA Annual Return (AOC-4/MGT-7)",
      category: "CORPORATE",
      plainSummary:
        "Annual filing with Ministry of Corporate Affairs. Companies must file annual returns and financial statements. AOC-4 is for financial statements, MGT-7 is for annual return.",
      applicabilityHints: JSON.stringify({ entityTypes: ["PVT_LTD", "PUBLIC_LTD"] }),
      frequency: "ANNUAL",
      dueRuleDemo: "DEMO: due within 30 days of AGM",
      sourceTitle: "DEMO: MCA Filing Requirements",
      sourceUrl: "https://example.com/demo-source/mca-annual",
      lastUpdatedAt: new Date(),
    },
    // UAE
    {
      country: "UAE",
      title: "DEMO: VAT Return Filing",
      category: "TAX",
      plainSummary:
        "Quarterly VAT return filing in UAE. Businesses with annual revenue above AED 375,000 must register for VAT and file quarterly returns.",
      applicabilityHints: JSON.stringify({ minRevenue: 375000 }),
      frequency: "QUARTERLY",
      dueRuleDemo: "DEMO: due 28 days after period end",
      sourceTitle: "DEMO: FTA VAT Guidelines",
      sourceUrl: "https://example.com/demo-source/uae-vat-return",
      lastUpdatedAt: new Date(),
    },
    {
      country: "UAE",
      title: "DEMO: VAT Payment Confirmation",
      category: "TAX",
      plainSummary:
        "Confirmation and payment of VAT liability after filing return. VAT must be paid within 28 days of period end.",
      applicabilityHints: JSON.stringify({ minRevenue: 375000 }),
      frequency: "QUARTERLY",
      dueRuleDemo: "DEMO: due 28 days after period end",
      sourceTitle: "DEMO: FTA Payment Guidelines",
      sourceUrl: "https://example.com/demo-source/uae-vat-payment",
      lastUpdatedAt: new Date(),
    },
    {
      country: "UAE",
      title: "DEMO: Corporate Tax Annual Return (if applicable)",
      category: "TAX",
      plainSummary:
        "Corporate tax return filing in UAE. Applies to businesses meeting certain criteria under the new corporate tax regime.",
      applicabilityHints: JSON.stringify({ minRevenue: 0 }),
      frequency: "ANNUAL",
      dueRuleDemo: "DEMO: due 9 months after financial year end",
      sourceTitle: "DEMO: FTA Corporate Tax Guidelines",
      sourceUrl: "https://example.com/demo-source/uae-corporate-tax",
      lastUpdatedAt: new Date(),
    },
    {
      country: "UAE",
      title: "DEMO: Payroll/WPS Compliance Check",
      category: "LABOR",
      plainSummary:
        "Wages Protection System (WPS) compliance. Employers must pay salaries through WPS and ensure timely payment to employees.",
      applicabilityHints: JSON.stringify({ minEmployees: 1 }),
      frequency: "MONTHLY",
      dueRuleDemo: "DEMO: due by end of each month",
      sourceTitle: "DEMO: MOHRE WPS Guidelines",
      sourceUrl: "https://example.com/demo-source/uae-wps",
      lastUpdatedAt: new Date(),
    },
    // KSA
    {
      country: "KSA",
      title: "DEMO: VAT Return Filing (KSA)",
      category: "TAX",
      plainSummary:
        "Monthly VAT return filing in Saudi Arabia. Businesses registered for VAT must file monthly returns.",
      applicabilityHints: JSON.stringify({ minRevenue: 0 }),
      frequency: "MONTHLY",
      dueRuleDemo: "DEMO: due by end of following month",
      sourceTitle: "DEMO: GAZT VAT Guidelines",
      sourceUrl: "https://example.com/demo-source/ksa-vat",
      lastUpdatedAt: new Date(),
    },
    {
      country: "KSA",
      title: "DEMO: GOSI Payroll Compliance Check",
      category: "LABOR",
      plainSummary:
        "General Organization for Social Insurance (GOSI) contributions. Employers must contribute to GOSI for employee social insurance.",
      applicabilityHints: JSON.stringify({ minEmployees: 1 }),
      frequency: "MONTHLY",
      dueRuleDemo: "DEMO: due by 15th of following month",
      sourceTitle: "DEMO: GOSI Guidelines",
      sourceUrl: "https://example.com/demo-source/ksa-gosi",
      lastUpdatedAt: new Date(),
    },
  ];

  const createdCatalogItems = await Promise.all(
    catalogItems.map((item) => prisma.complianceCatalogItem.create({ data: item }))
  );

  // Create entity requirements for BharatBazaar
  const indiaItems = createdCatalogItems.filter((item) => item.country === "INDIA");
  const uaeItems = createdCatalogItems.filter((item) => item.country === "UAE");
  const ksaItems = createdCatalogItems.filter((item) => item.country === "KSA");

  // 8 ACTIVE, 2 MAYBE, 2 NOT_APPLICABLE for BharatBazaar
  const bharatRequirements = [
    ...indiaItems.slice(0, 6).map((item) => ({
      entityId: entityA1.id,
      catalogItemId: item.id,
      status: "ACTIVE",
      aiReasoning: "Applies based on business profile and entity type.",
    })),
    ...indiaItems.slice(6, 8).map((item) => ({
      entityId: entityA1.id,
      catalogItemId: item.id,
      status: "MAYBE",
      aiReasoning: "May apply depending on specific business activities.",
    })),
    ...ksaItems.map((item) => ({
      entityId: entityA1.id,
      catalogItemId: item.id,
      status: "NOT_APPLICABLE",
      aiReasoning: "Not applicable - entity is in India, not KSA.",
    })),
  ];

  await Promise.all(
    bharatRequirements.map((req) =>
      prisma.entityRequirement.create({ data: req })
    )
  );

  // Create entity requirements for DesertDunes
  const desertRequirements = [
    ...uaeItems.map((item) => ({
      entityId: entityB1.id,
      catalogItemId: item.id,
      status: "ACTIVE",
      aiReasoning: "Applies to UAE entities.",
    })),
    ...ksaItems.map((item) => ({
      entityId: entityB1.id,
      catalogItemId: item.id,
      status: "NOT_APPLICABLE",
      aiReasoning: "Not applicable - entity is in UAE, not KSA.",
    })),
  ];

  await Promise.all(
    desertRequirements.map((req) =>
      prisma.entityRequirement.create({ data: req })
    )
  );

  // Create calendar events (next 60 days)
  const now = new Date();
  const events = [
    {
      workspaceId: workspaceA.id,
      entityId: entityA1.id,
      title: "DEMO: GST Return (GSTR-3B) Due",
      description: "Monthly GST return filing deadline",
      startDate: new Date(now.getTime() + 15 * 24 * 60 * 60 * 1000),
      dueDate: new Date(now.getTime() + 20 * 24 * 60 * 60 * 1000),
      status: "UPCOMING",
      sourceType: "REQUIREMENT",
    },
    {
      workspaceId: workspaceA.id,
      entityId: entityA1.id,
      title: "DEMO: TDS Deposit Due",
      description: "Monthly TDS deposit deadline",
      startDate: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000),
      dueDate: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000),
      status: "UPCOMING",
      sourceType: "REQUIREMENT",
    },
    {
      workspaceId: workspaceA.id,
      entityId: entityA1.id,
      title: "DEMO: PF Contribution Due",
      description: "Monthly PF contribution deadline",
      startDate: new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000),
      dueDate: new Date(now.getTime() + 15 * 24 * 60 * 60 * 1000),
      status: "UPCOMING",
      sourceType: "REQUIREMENT",
    },
    {
      workspaceId: workspaceA.id,
      entityId: entityA1.id,
      title: "DEMO: Overdue Event (Past Due)",
      description: "This is an overdue event for demonstration",
      startDate: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000),
      dueDate: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
      status: "OVERDUE",
      sourceType: "REQUIREMENT",
    },
    {
      workspaceId: workspaceB.id,
      entityId: entityB1.id,
      title: "DEMO: VAT Return Filing Due",
      description: "Quarterly VAT return filing deadline",
      startDate: new Date(now.getTime() + 20 * 24 * 60 * 60 * 1000),
      dueDate: new Date(now.getTime() + 28 * 24 * 60 * 60 * 1000),
      status: "UPCOMING",
      sourceType: "REQUIREMENT",
    },
  ];

  await Promise.all(
    events.map((event) => prisma.calendarEvent.create({ data: event }))
  );

  // Create tasks
  const task1 = await prisma.task.create({
    data: {
      workspaceId: workspaceA.id,
      entityId: entityA1.id,
      title: "Upload sales report for GST (DEMO)",
      description: "Gather and upload sales report for GST return preparation",
      status: "TODO",
      priority: "HIGH",
      dueDate: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000),
    },
  });

  await prisma.taskChecklistItem.createMany({
    data: [
      { taskId: task1.id, label: "Collect sales invoices", isDone: false },
      { taskId: task1.id, label: "Verify GST calculations", isDone: false },
      { taskId: task1.id, label: "Upload to system", isDone: false },
    ],
  });

  const task2 = await prisma.task.create({
    data: {
      workspaceId: workspaceA.id,
      entityId: entityA1.id,
      title: "Review TDS challan draft (DEMO)",
      description: "Review and approve TDS challan before submission",
      status: "IN_PROGRESS",
      priority: "MEDIUM",
      dueDate: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000),
    },
  });

  const task3 = await prisma.task.create({
    data: {
      workspaceId: workspaceA.id,
      entityId: entityA1.id,
      title: "PF/ESI payroll numbers verification (DEMO)",
      description: "Verify PF and ESI contribution numbers for the month",
      status: "TODO",
      priority: "MEDIUM",
      dueDate: new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000),
    },
  });

  await prisma.task.create({
    data: {
      workspaceId: workspaceB.id,
      entityId: entityB1.id,
      title: "Prepare VAT return draft (DEMO)",
      description: "Prepare draft VAT return for review",
      status: "TODO",
      priority: "HIGH",
      dueDate: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000),
    },
  });

  // Create documents
  const doc1 = await prisma.document.create({
    data: {
      workspaceId: workspaceA.id,
      entityId: entityA1.id,
      filename: "demo-invoice-report.pdf",
      originalName: "Sales Report Q1 2024.pdf",
      mimeType: "application/pdf",
      sizeBytes: 245760,
      docType: "INVOICE_REPORT",
      extractedTextDemo:
        "DEMO: This document contains sales invoices for Q1 2024. Total sales: ₹45,00,000. GST collected: ₹8,10,000.",
      tags: JSON.stringify(["sales", "gst", "q1-2024"]),
    },
  });

  await prisma.document.create({
    data: {
      workspaceId: workspaceA.id,
      entityId: entityA1.id,
      filename: "demo-payroll.pdf",
      originalName: "Payroll Summary March 2024.pdf",
      mimeType: "application/pdf",
      sizeBytes: 128000,
      docType: "PAYROLL",
      extractedTextDemo:
        "DEMO: Payroll summary for March 2024. Total employees: 12. PF contribution: ₹24,000. ESI contribution: ₹8,000.",
      tags: JSON.stringify(["payroll", "pf", "esi"]),
    },
  });

  const noticeDoc = await prisma.document.create({
    data: {
      workspaceId: workspaceA.id,
      entityId: entityA1.id,
      filename: "demo-notice.pdf",
      originalName: "GST Notice - Mismatch Query.pdf",
      mimeType: "application/pdf",
      sizeBytes: 51200,
      docType: "NOTICE",
      extractedTextDemo:
        "DEMO: Notice from GST Authority regarding mismatch in GSTR-3B filing. Please provide clarification and supporting documents.",
      tags: JSON.stringify(["notice", "gst", "query"]),
    },
  });

  await prisma.document.create({
    data: {
      workspaceId: workspaceB.id,
      entityId: entityB1.id,
      filename: "demo-vat-return.pdf",
      originalName: "VAT Return Q1 2024.pdf",
      mimeType: "application/pdf",
      sizeBytes: 192000,
      docType: "RETURN",
      extractedTextDemo:
        "DEMO: VAT return for Q1 2024. Total sales: AED 2,500,000. VAT collected: AED 125,000.",
      tags: JSON.stringify(["vat", "return", "q1-2024"]),
    },
  });

  // Create notices
  await prisma.notice.create({
    data: {
      workspaceId: workspaceA.id,
      entityId: entityA1.id,
      title: "DEMO Notice: GST mismatch query",
      authorityDemo: "DEMO: GST Authority",
      receivedDate: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000),
      responseDueDateDemo: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000),
      documentId: noticeDoc.id,
      status: "OPEN",
      aiSummary:
        "DEMO: Notice regarding mismatch in GSTR-3B filing. Authority requests clarification on sales figures and supporting documents.",
      aiRiskLevel: "MEDIUM",
      aiActionPlan: JSON.stringify([
        "Upload supporting invoices",
        "Reconcile sales data",
        "Draft response letter",
        "Submit response before deadline",
      ]),
    },
  });

  await prisma.notice.create({
    data: {
      workspaceId: workspaceB.id,
      entityId: entityB1.id,
      title: "DEMO Notice: VAT clarification request",
      authorityDemo: "DEMO: FTA (Federal Tax Authority)",
      receivedDate: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
      responseDueDateDemo: new Date(now.getTime() + 15 * 24 * 60 * 60 * 1000),
      status: "OPEN",
      aiSummary:
        "DEMO: Routine clarification request regarding VAT return filing. Low risk, standard procedure.",
      aiRiskLevel: "LOW",
      aiActionPlan: JSON.stringify([
        "Review VAT return details",
        "Prepare clarification response",
        "Submit response",
      ]),
    },
  });

  // Create regulatory updates
  const update1 = await prisma.regUpdate.create({
    data: {
      country: "INDIA",
      title: "DEMO: GST Rate Changes Effective April 2024",
      summaryPlain:
        "DEMO: New GST rate changes announced for certain product categories. Review your product catalog to ensure compliance with updated rates.",
      effectiveDateDemo: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000),
      sourceUrlDemo: "https://example.com/demo-source/gst-rate-changes",
      publishedAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
    },
  });

  const update2 = await prisma.regUpdate.create({
    data: {
      country: "INDIA",
      title: "DEMO: TDS Compliance Updates",
      summaryPlain:
        "DEMO: Updated TDS compliance requirements for FY 2024-25. New thresholds and rates apply.",
      effectiveDateDemo: new Date(now.getTime() + 60 * 24 * 60 * 60 * 1000),
      sourceUrlDemo: "https://example.com/demo-source/tds-updates",
      publishedAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
    },
  });

  const update3 = await prisma.regUpdate.create({
    data: {
      country: "UAE",
      title: "DEMO: Corporate Tax Registration Deadline",
      summaryPlain:
        "DEMO: Reminder about corporate tax registration deadlines. Ensure your business is registered if applicable.",
      effectiveDateDemo: new Date(now.getTime() + 45 * 24 * 60 * 60 * 1000),
      sourceUrlDemo: "https://example.com/demo-source/uae-corporate-tax",
      publishedAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
    },
  });

  // Create update impacts
  await prisma.updateImpact.create({
    data: {
      updateId: update1.id,
      entityId: entityA1.id,
      affects: "YES",
      aiImpactSummary:
        "DEMO: This update directly affects your business. Review product categories and update pricing systems.",
      recommendedActions: JSON.stringify([
        {
          title: "Review product catalog",
          description: "Check which products are affected by rate changes",
          priority: "HIGH",
        },
        {
          title: "Update pricing systems",
          description: "Ensure pricing reflects new GST rates",
          priority: "MEDIUM",
        },
      ]),
    },
  });

  await prisma.updateImpact.create({
    data: {
      updateId: update2.id,
      entityId: entityA1.id,
      affects: "YES",
      aiImpactSummary:
        "DEMO: TDS compliance updates apply to your business. Review current TDS processes.",
      recommendedActions: JSON.stringify([
        {
          title: "Review TDS processes",
          description: "Update TDS calculation and deposit procedures",
          priority: "MEDIUM",
        },
      ]),
    },
  });

  await prisma.updateImpact.create({
    data: {
      updateId: update3.id,
      entityId: entityB1.id,
      affects: "YES",
      aiImpactSummary:
        "DEMO: Corporate tax registration may be required. Review eligibility criteria.",
      recommendedActions: JSON.stringify([
        {
          title: "Assess corporate tax eligibility",
          description: "Determine if registration is required",
          priority: "HIGH",
        },
      ]),
    },
  });

  // Create chat threads and messages
  const thread1 = await prisma.chatThread.create({
    data: {
      workspaceId: workspaceA.id,
      entityId: entityA1.id,
      title: "GST Compliance Questions",
    },
  });

  await prisma.chatMessage.createMany({
    data: [
      {
        threadId: thread1.id,
        role: "USER",
        content: "What is GST and when do I need to file returns?",
        citations: JSON.stringify([]),
      },
      {
        threadId: thread1.id,
        role: "ASSISTANT",
        content:
          "GST (Goods and Services Tax) is a consumption tax in India. You need to file monthly returns (GSTR-3B) by the 20th of the following month. This is demo guidance only - not legal/tax advice.",
        citations: JSON.stringify([
          {
            title: "DEMO: GST Monthly Return (GSTR-3B)",
            url: "https://example.com/demo-source/gst-gstr3b",
            lastUpdatedAt: new Date().toISOString(),
            confidence: "HIGH",
          },
        ]),
      },
    ],
  });

  const thread2 = await prisma.chatThread.create({
    data: {
      workspaceId: workspaceB.id,
      entityId: entityB1.id,
      title: "VAT Return Questions",
    },
  });

  await prisma.chatMessage.createMany({
    data: [
      {
        threadId: thread2.id,
        role: "USER",
        content: "When is my VAT return due?",
        citations: JSON.stringify([]),
      },
      {
        threadId: thread2.id,
        role: "ASSISTANT",
        content:
          "VAT returns in UAE are typically due 28 days after the end of each quarter. Check your calendar for specific deadlines. This is demo guidance only - not legal/tax advice.",
        citations: JSON.stringify([
          {
            title: "DEMO: VAT Return Filing",
            url: "https://example.com/demo-source/uae-vat-return",
            lastUpdatedAt: new Date().toISOString(),
            confidence: "HIGH",
          },
        ]),
      },
    ],
  });

  // Create usage counters
  await prisma.usageCounter.create({
    data: {
      workspaceId: workspaceA.id,
      period: new Date().toISOString().slice(0, 7),
      aiMessagesUsed: 5,
      noticesAnalyzedUsed: 1,
      documentsStoredBytesUsed: BigInt(425760),
    },
  });

  await prisma.usageCounter.create({
    data: {
      workspaceId: workspaceB.id,
      period: new Date().toISOString().slice(0, 7),
      aiMessagesUsed: 2,
      noticesAnalyzedUsed: 1,
      documentsStoredBytesUsed: BigInt(192000),
    },
  });

  console.log("✅ Seeding completed!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
