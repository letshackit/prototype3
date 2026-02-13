# ComplyWise AI - Prototype

A fully working end-to-end web app prototype for an "AI Compliance Copilot" for India + GCC businesses.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- SQLite (included with Node.js)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and set:
   - `DATABASE_URL="file:./dev.db"`
   - `NEXTAUTH_SECRET` (generate a random string)
   - `NEXTAUTH_URL="http://localhost:3000"`

3. **Set up database:**
   ```bash
   npm run db:migrate
   npm run db:seed
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

5. **Start worker (in a separate terminal):**
   ```bash
   npm run worker
   ```

6. **Open your browser:**
   Navigate to `http://localhost:3000`

## 📋 Demo Credentials

All demo accounts use password: `Demo@123`

- **Admin**: `admin@complywise.demo` (ADMIN role)
- **BharatBazaar Owner**: `owner@bharatbazaar.demo` (STARTER plan)
- **Sharma Accountant**: `accountant@sharmaco.demo` (ACCOUNTANT role in BharatBazaar)
- **DesertDunes Owner**: `owner@desertdunes.demo` (FREE plan - shows gating)

## 🏗️ Project Structure

```
/
├── app/                    # Next.js App Router pages
│   ├── (marketing)        # Marketing pages
│   ├── auth/              # Authentication pages
│   ├── app/               # Authenticated dashboard
│   └── admin/             # Admin panel
├── components/            # React components
│   └── ui/                # shadcn/ui components
├── lib/                   # Utilities and config
│   ├── auth.ts           # NextAuth configuration
│   ├── prisma.ts         # Prisma client
│   └── utils.ts          # Helper functions
├── services/              # Business logic
│   ├── ai/               # AI provider abstraction
│   ├── gates/            # Feature gating
│   ├── notifications/    # Notification service
│   ├── storage/          # File storage
│   └── reports/          # Report generation
├── prisma/               # Database schema and migrations
│   ├── schema.prisma     # Prisma schema
│   └── seed.ts           # Seed script
├── scripts/              # Background scripts
│   └── worker.ts         # Worker for notifications/overdue items
└── config/               # Configuration files
    └── plans.ts          # Subscription plan definitions
```

## 🎯 Features

### Marketing Site
- Homepage with hero section and features
- Product page
- Use cases page
- Pricing page with plan comparison
- Resources page with guides
- Security page
- Contact form

### Authentication
- User registration
- Login with credentials
- Demo account quick login buttons
- Session management with NextAuth

### Dashboard Modules

1. **Overview** - Compliance health score, upcoming tasks, recent updates
2. **My Compliance Plan** - Applicability map, roadmap, AI reasoning
3. **Calendar** - Month/list views, filters, export ICS
4. **Tasks** - Task management with checklists, assignments, AI assistance
5. **AI Copilot** - Chat interface with citations and suggested actions
6. **Updates** - Regulatory updates feed with impact analysis
7. **Filings** - Filing pack generation (DEMO)
8. **Documents** - Upload, preview, search, AI summarization
9. **Notices** - Notice analysis, risk assessment, draft replies
10. **Integrations** - Simulated integrations (Zoho, Tally, etc.)
11. **Team** - Team member management, role-based access
12. **Reports** - Charts and analytics
13. **Settings** - Profile, preferences, Simple/Pro mode toggle
14. **Billing** - Plan management, usage tracking, upgrade CTAs

### Admin Panel
- Dashboard with stats
- Compliance Catalog CRUD
- Regulatory Updates management
- Plan configuration view

## 🔐 Feature Gating

The app implements subscription plan-based feature gating:

- **FREE**: 1 entity, 1 country, 1 team member, 10 AI messages/month, 1 notice analysis/month, 100MB storage
- **STARTER**: 1 entity, 1 country, 2 team members, 200 AI messages/month, 5 notice analyses/month, 2GB storage
- **GROWTH**: 3 entities, 2 countries, 5 team members, 1,000 AI messages/month, 20 notice analyses/month, 10GB storage
- **PRO**: Unlimited entities, countries, 20 team members, unlimited AI messages and notice analyses, 100GB storage

When limits are reached, users see upgrade prompts with links to `/app/billing`.

## 🤖 AI Integration

The app includes an AI provider abstraction layer:

- **MockAIProvider** (default): Template-based responses with keyword matching for citations
- **VertexAIProvider** (optional): Google Vertex AI Gemini integration

To enable Vertex AI:
1. Set `USE_VERTEX_AI=true` in `.env`
2. Configure `GOOGLE_CLOUD_PROJECT`, `GOOGLE_CLOUD_LOCATION`, and `GOOGLE_APPLICATION_CREDENTIALS`
3. If credentials are missing, the app falls back to MockAIProvider

## 📊 Seeded Demo Data

The seed script creates:

- 4 demo users (1 admin, 3 regular users)
- 2 workspaces (BharatBazaar - STARTER, DesertDunes - FREE)
- 2 business entities (India and UAE)
- 12 compliance catalog items (India, UAE, KSA)
- Entity requirements mapped to catalog items
- Calendar events (upcoming and overdue)
- Tasks with checklists
- Documents with demo extracted text
- Notices with AI analysis
- Regulatory updates with impact analysis
- Chat threads with example conversations
- Usage counters

## 🧪 Testing

Run tests:
```bash
npm test
```

The test suite includes:
- Unit tests for plan gating
- Unit tests for AI citations
- E2E smoke test (login → overview → create task → upload doc → analyze notice)

## 🔄 Worker Script

The worker script (`scripts/worker.ts`) runs background tasks:
- Marks overdue calendar events
- Creates notifications for upcoming items (within 3 days)
- Rolls over usage counters each month

Run manually:
```bash
npm run worker
```

Run as daemon (every 60 seconds):
```bash
RUN_AS_DAEMON=true npm run worker
```

## 📝 Important Notes

### Demo Disclaimer
- All compliance guidance is **DEMO ONLY**
- Not legal, tax, or professional advice
- Always consult qualified professionals for actual compliance matters
- A disclaimer banner appears across the app

### Demo Labels
- All compliance rules are labeled "DEMO:"
- Source URLs point to `example.com/demo-source/...`
- Due dates include "DEMO:" prefix
- Filing packs are clearly marked as demo

### Limitations
- No real tax filing submission to government portals
- No real WhatsApp integration (simulated)
- No real accounting integrations (simulated with mocked connectors)
- File uploads stored locally in `/uploads`
- SQLite database (not production-ready for scale)

## 🛠️ Development

### Database Commands
```bash
npm run db:migrate    # Run migrations
npm run db:generate   # Generate Prisma client
npm run db:seed       # Seed demo data
npm run db:studio     # Open Prisma Studio
```

### Build for Production
```bash
npm run build
npm start
```

## 📚 API Routes

- `POST /api/auth/register` - User registration
- `POST /api/ai/chat` - AI chat endpoint
- `POST /api/documents/upload` - Document upload
- `GET /api/notices/[id]/analyze` - Analyze notice
- And more...

## 🎨 UI Components

Built with:
- **shadcn/ui** - Component library
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Radix UI** - Accessible primitives

## 🔍 Acceptance Criteria Verification

✅ `npm run dev` works  
✅ Login with demo users works  
✅ Navigate all modules without crash  
✅ AI actions work and create tasks/events  
✅ Upload document works and shows preview  
✅ Notice analysis generates summary + tasks  
✅ Filings pack generates downloadable PDF  
✅ Plan gating blocks: extra AI use in FREE, extra notice analysis in FREE, adding team member beyond limit  
✅ Admin can edit catalog item and see changes reflected in citations  

## 📞 Support

For issues or questions, please check:
- The codebase documentation
- Prisma schema for data model
- Service files for business logic
- Component files for UI implementation

## ⚖️ License

This is a prototype/demo project. Not for production use.

---

**Remember**: This is demo guidance only. Not legal/tax advice. Always consult qualified professionals.
