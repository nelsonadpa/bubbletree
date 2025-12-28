# SITI System (eRegistrations 2.0)

> **Registry Intelligence Platform** - Transforming complex bureaucracy into streamlined Attributes and Credentials

## 🎯 Overview

The SITI System is a modern government registry platform that implements the **UNCTAD eRegistrations 2025 Glossary**, shifting from traditional "procedures" to interconnected "registries" with AI-assisted ingestion and a humanized user experience.

### Key Features

- **Scope Determinator**: Conversational wizard that replaces traditional search
- **3-Column Rwanda-Style Interface**: Journey navigation, narrative content, and humanized authority info
- **AI Ingestion Engine**: Transforms raw legal texts into machine-readable regulations
- **Credential-Based Flow**: Focus on attributes and credentials, not just forms
- **Transparency Widget**: Real officials with photos, direct contact, and embedded maps

## 🏗️ Architecture

### Stack

- **Frontend**: Next.js 14 (App Router), React 18, Tailwind CSS, Framer Motion
- **Backend**: Next.js API Routes, Anthropic Claude AI
- **Database**: PostgreSQL with Drizzle ORM
- **Maps**: Google Maps API (optional)

### Directory Structure

```
siti-system/
├── app/
│   ├── api/
│   │   ├── ingest-regulation/    # AI ingestion endpoint
│   │   └── registrations/         # Data retrieval endpoints
│   ├── components/
│   │   ├── ScopeDeterminator.tsx  # Conversational wizard
│   │   ├── ProcedureTimeline.tsx  # Column 1: Journey navigation
│   │   ├── StepDetailCard.tsx     # Column 2: Narrative content
│   │   └── AuthorityWidget.tsx    # Column 3: Human authority
│   ├── lib/
│   │   └── utils.ts               # Utility functions
│   ├── types/
│   │   └── index.ts               # TypeScript definitions
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── backend/
│   ├── prompts/
│   │   └── regulatory_parser.txt  # AI system prompt
│   └── services/
│       └── ai-ingestion.ts        # AI service
├── database/
│   ├── schema.ts                  # Drizzle ORM schema
│   └── client.ts                  # Database connection
├── SITI_SYSTEM_PRD.md            # Complete PRD documentation
└── README_SITI.md                # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- PostgreSQL database
- Anthropic API key (for Claude AI)

### Installation

1. **Clone and install dependencies**

```bash
npm install
```

2. **Set up environment variables**

```bash
cp .env.example .env
```

Edit `.env` and add your credentials:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/siti_system
ANTHROPIC_API_KEY=your_anthropic_api_key_here
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```

3. **Generate and run database migrations**

```bash
npm run db:generate
npm run db:migrate
```

4. **Start the development server**

```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## 📖 Usage Guide

### 1. Ingest a Regulation (AI-Powered)

Send raw regulatory text to the AI ingestion endpoint:

```bash
curl -X POST http://localhost:3000/api/ingest-regulation \
  -H "Content-Type: application/json" \
  -d '{
    "text": "To obtain a commercial license, applicants must first visit the Municipality of Lomas, Licensing Directorate, located at 8700 Hipólito Yrigoyen Ave. The inspector, Arch. Roberto Gómez, will conduct a technical inspection..."
  }'
```

The AI will:
- Detect jurisdiction blocks (registries)
- Extract interactions (steps) with specific verbs (REQUEST, PAY, PRESENT, etc.)
- Identify officials, locations, costs, and metadata
- Store structured data in the database

### 2. View Registrations

Retrieve all registrations:

```bash
curl http://localhost:3000/api/registrations
```

Get a specific registration with full details:

```bash
curl http://localhost:3000/api/registrations/[id]
```

### 3. User Flow

1. **Home Page**: User enters intent in the Scope Determinator
2. **Wizard**: System asks conditional questions to determine required registries
3. **Journey View**: 3-column interface displays:
   - **Left**: Timeline of registry blocks
   - **Center**: Current step with narrative description
   - **Right**: Authority info with official's photo and map

## 🗄️ Database Schema

The system uses the **2025 Glossary terminology**:

### Core Tables

- **registrations**: Legal obligations (formerly "procedures")
- **registries**: Authorities holding source of truth
- **jurisdiction_blocks**: Links registrations to registries
- **interactions**: Atomic steps within a block
- **officials**: Real people responsible for steps
- **attributes**: Data elements collected
- **credentials**: Structured output packages
- **user_sessions**: Track user progress

### Key Relationships

```
Registration (1) -> (N) JurisdictionBlock
JurisdictionBlock (N) -> (1) Registry
JurisdictionBlock (1) -> (N) Interaction
Interaction (1) -> (1) Official
```

## 🎨 Component Architecture

### ScopeDeterminator

The conversational wizard that determines user scope:

```tsx
<ScopeDeterminator onScopeComplete={(scope) => {
  // Navigate to registration with scope data
}} />
```

### 3-Column Layout

```tsx
<div className="grid grid-cols-12 gap-6">
  {/* Column 1: The Journey */}
  <div className="col-span-3">
    <ProcedureTimeline
      blocks={blocks}
      currentBlockId={currentBlock}
    />
  </div>

  {/* Column 2: The Narrative */}
  <div className="col-span-6">
    <StepDetailCard
      interaction={currentInteraction}
      blockInfo={blockInfo}
    />
  </div>

  {/* Column 3: The Authority */}
  <div className="col-span-3">
    <AuthorityWidget
      registry={registry}
      official={official}
      location={location}
    />
  </div>
</div>
```

## 🤖 AI Ingestion Logic

The AI follows strict parsing rules defined in `backend/prompts/regulatory_parser.txt`:

### 1. Jurisdiction Detection
Creates new blocks when:
- Citizen changes institution (Tax Authority → Municipality)
- An enabling credential is issued

### 2. Interaction Atomization
Uses only these verbs:
- **REQUEST**: Ask for service
- **PAY**: Make payment
- **PRESENT**: Submit documents
- **RECEIVE**: Get inspection
- **OBTAIN**: Receive credential

### 3. Metadata Extraction
Extracts:
- Entity and unit names
- Responsible officials
- Physical locations
- Cost formulas
- Time estimates

### 4. Attribute Mapping
Maps user-provided data to `target_attributes`:
- Name, Address, Tax ID
- Safety compliance
- Fire extinguisher validity
- etc.

## 🎯 Design Principles (Rwanda Style)

### Visual Hierarchy
1. **Status Indicators**: 🟢 Completed, 🟡 In Progress, 🔒 Locked
2. **Jurisdiction Changes**: Highlighted transitions between authorities
3. **Credential Cards**: Visual preview (NOT generic PDF icon)

### Humanization
- **Real Photos**: Officials shown with actual avatars
- **Direct Contact**: Email/phone buttons
- **Transparency**: Embedded maps, working hours, status

### Natural Language
- **NO Legal Jargon**: Descriptions explain physical experience
- **Infinitive Verbs**: "Request Inspection" not "Inspection Request"
- **Conversational**: "The inspector will visit your premises..."

## 🔧 Development Tips

### Adding a New Interaction Type

1. Update TypeScript type in `app/types/index.ts`:
```typescript
export type InteractionType = 'physical_inspection' | 'digital' | 'hybrid' | 'payment' | 'your_new_type'
```

2. Update AI prompt in `backend/prompts/regulatory_parser.txt`

3. Handle in UI components as needed

### Customizing the AI Model

Edit `backend/services/ai-ingestion.ts`:

```typescript
const response = await anthropic.messages.create({
  model: 'claude-sonnet-4-5-20250929', // Change model here
  max_tokens: 4096,
  // ...
})
```

### Styling Theme

Rwanda-inspired colors are defined in `tailwind.config.js`:

```javascript
colors: {
  'rwanda-blue': '#00A1DE',
  'rwanda-green': '#00A651',
  'rwanda-yellow': '#FDDA24',
}
```

## 📚 Additional Resources

- **Full PRD**: See `SITI_SYSTEM_PRD.md` for complete product requirements
- **2025 Glossary**: Understand the shift from "procedures" to "registries"
- **UNCTAD Methodology**: Registry Intelligence paradigm

## 🤝 Contributing

This system is designed for government digital transformation projects. Key areas for contribution:

1. Additional interaction types
2. Multi-language support
3. Accessibility improvements
4. Mobile-optimized UI
5. Integration with existing government systems

## 📄 License

[Your license here]

## 🙏 Credits

Built following the UNCTAD eRegistrations 2025 Methodology with inspiration from the Rwanda Trade Portal's humanized design approach.

---

**For complete implementation details, see `SITI_SYSTEM_PRD.md`**
