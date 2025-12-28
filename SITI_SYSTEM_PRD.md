# SITI SYSTEM (eRegistrations 2.0) - MASTER PRD

**Version:** 2.0 (Harmonized 2025)
**Status:** Ready for Development
**Recommended Stack:** Next.js (Frontend), Python/Node.js (Backend AI), PostgreSQL (DB).

---

## 1. EXECUTIVE VISION

The goal is to build a **"Registry Intelligence"** platform that transforms complex bureaucracy into a streamlined flow of **Attributes and Credentials**.

* **For the Citizen:** A conversational and visual interface (Rwanda Trade Style) that hides legal complexity and humanizes the interaction.
* **For the Government:** An AI-assisted ingestion engine that structures laws into **Machine Readable Regulations**, shifting the paradigm from simple "Procedures" to interconnected "Registries".

---

## 2. TECHNICAL GLOSSARY (The New 2025 Logic)

The system must be programmed using this specific terminology in its code and database schema, based on the provided glossary:

1. **REGISTRATION (Obligation):** Formerly called "Procedure". It is the legal obligation (e.g., "Incorporate a Company").
2. **REGISTRY (Entity):** The authority that holds the "source of truth" regarding a specific dataset (e.g., "Commercial Registry", "Tax Authority").
3. **SCOPE:** The set of data/attributes required to complete a registration. Replaces the traditional "Form".
4. **ASSERTION:** The validation of an attribute. It can come from the user (Affidavit) or from another Registry (Interoperability).
5. **CREDENTIAL:** Formerly called "Result/Certificate". It is a package of structured data the user receives at the end (e.g., "Tax ID Number + Active Status").

---

## 3. USER EXPERIENCE ARCHITECTURE (FRONTEND)

### 3.1 The "Scope Determinator" (Home Page)

Replaces the traditional search bar.

* **Logic:** Conversational Wizard.
* **Flow:**
  1. User declares an intent: *"I want to open a restaurant"*.
  2. System detects the **Involved Registries** (Health, Fire Dept, Commerce).
  3. System asks discarding questions (Conditional Logic): *"Do you sell alcohol?"*, *"Premises > 100m²?"*.

* **Output:** Generates a unique, personalized navigation route.

### 3.2 The "Friendly Step" Interface (Rwanda Style)

The core visualization. It must strictly follow a **3-Column Layout**:

#### COLUMN 1: The Journey (Navigation)

* Visualizes the list of **Registries (Blocks)** to visit.
* Clear status indicators: 🟢 Completed, 🟡 In Progress, 🔒 Locked (requires prior credential).
* Must visually highlight when the user changes **Jurisdiction** (e.g., Exiting "Customs" -> Entering "Health Ministry").

#### COLUMN 2: The Narrative (Core Content)

* **Step Title:** Infinitive Verb + Object (e.g., *"Receive Warehouse Inspection"*).
* **Description:** Text in natural language (NOT legal jargon). Explains the physical experience.
* **Requirements Card:** Interactive checklist of required attributes.
* **Credential Card (Result):** Do not show a generic PDF icon. Display a visual card stating: *"Upon completion, you will obtain the Credential: Operation Permit (Valid for 1 year)"*.

#### COLUMN 3: The Humanized Authority (Vital)

The component that builds trust (Transparency Widget).

* **Logo & Unit:** Specific department name.
* **Embedded Map:** Exact location with a Waze/Google Maps link.
* **Official's Card:**
  * Real Photo (Avatar).
  * Name and Role.
  * Direct Contact Button (Email/Phone).
  * Status: "Open now / Closed".

---

## 4. DATA MODEL (BACKEND SCHEMA)

Copy this JSON/Relational schema to configure your database (PostgreSQL/Supabase).

```json
{
  "registration_service": {
    "id": "srv_001",
    "title": "Commercial Licensing",
    "nature": "OBLIGATION",
    "jurisdictions_flow": [
      {
        "id": "block_A",
        "registry_authority": "Municipality of Lomas",
        "registry_unit": "Licensing Directorate",
        "interactions": [
          {
            "step_id": "step_101",
            "verb": "REQUEST",
            "title": "Request Technical Inspection",
            "description": "The inspector will visit the premises to verify...",
            "interaction_type": "physical_inspection",
            "target_attributes": ["safety_compliance", "fire_extinguisher_validity"],
            "requirements": ["Building Plan", "Fee Payment"],
            "cost": {
              "formula": "150 USD + (m2 * 0.10)",
              "currency": "USD"
            },
            "official_in_charge": {
              "name": "Arch. Roberto Gómez",
              "role": "Chief Inspector",
              "photo_url": "/assets/officials/roberto.jpg"
            },
            "location": {
              "lat": -34.76,
              "lng": -58.40,
              "address": "8700 Hipólito Yrigoyen Ave."
            }
          }
        ],
        "output_credential": {
          "name": "Zoning Certificate",
          "validity_days": 365
        }
      }
    ]
  }
}
```

---

## 5. AI INGESTION ENGINE (SYSTEM PROMPT)

This is the brain of the system. Configure your LLM (OpenAI/Anthropic) with these instructions to transform raw PDFs into the JSON structure above.

**Copy to file: `backend/prompts/regulatory_parser.txt`**

```text
ROLE: Government Data Architect (eRegistrations 2025 Methodology).

TASK: Convert bureaucratic legal texts into Structured Registry Systems (JSON).

LOGIC RULES (THE ACTIVE GLOSSARY):

1. JURISDICTION DETECTION (BLOCKS):
   - A procedure is not flat. It is divided by REGISTRY AUTHORITY.
   - Create a NEW BLOCK (Object in JSON) when:
     A. The citizen must change physical or digital institution (e.g., From "Tax Authority" to "Municipality").
     B. An enabling CREDENTIAL is issued which is necessary for the next step.

2. INTERACTION ATOMIZATION (STEPS):
   - Each action is a unique step.
   - Strictly use these verbs: REQUEST, PAY, PRESENT, RECEIVE (inspection), OBTAIN (credential).
   - If text says "Pay and bring the receipt", these are 2 steps: 1. PAY, 2. PRESENT.

3. METADATA EXTRACTION (RWANDA STYLE):
   - For each step, you MUST extract:
     * Entity and Specific Unit (Registry Authority).
     * Responsible Official (If the text mentions roles or specific people).
     * Location (If addresses are mentioned).
     * Cost (Mathematical formulas).
     * Time (Waiting vs. Attention time).

4. TRANSITION TO ATTRIBUTES:
   - Identify what data the user is providing in each step (e.g., "Name", "Address", "Blueprints"). Map them into the "target_attributes" field.

INPUT: [Raw text from Regulation/PDF]
OUTPUT: Valid JSON following the 'registration_service' schema.
```

---

## 6. QUICK IMPLEMENTATION GUIDE (Replit / Cursor)

### Step 1: Environment Setup

* Initialize a **Next.js** project (App Router).
* Set up a **PostgreSQL** database.
* Install dependencies: `lucide-react` (icons), `framer-motion` (UI animations), `openai` (or Anthropic SDK).

### Step 2: Backend (Ingestion)

* Create an API Route `/api/ingest-regulation`.
* This route receives text/PDF, sends it to the LLM with the **System Prompt** (Section 5), and saves the resulting JSON to the DB.

### Step 3: Frontend (Components)

Create the following components based on the visual specification (Section 3.2):

1. `ProcedureTimeline.tsx`: The left column with the list of blocks.
2. `StepDetailCard.tsx`: The center column with the friendly narrative.
3. `AuthorityWidget.tsx`: The right column with the official's photo and map. **(Crucial for the "Human Factor")**.

### Step 4: Validation

* Upload a test PDF (e.g., "Driving License").
* Verify that the AI has separated the blocks by Jurisdiction (e.g., "Medical Clinic" separated from "Traffic Office").
* Verify that the UI displays the official's photo and the map.

---

*This document contains everything necessary to build the SITI system under the UNCTAD philosophy and the 2025 Glossary.*
