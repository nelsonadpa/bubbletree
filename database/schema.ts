import { pgTable, text, timestamp, jsonb, integer, uuid, varchar, decimal } from 'drizzle-orm/pg-core'

/**
 * SITI System Database Schema
 * Based on the 2025 Glossary: Registrations, Registries, Scopes, Assertions, Credentials
 */

// REGISTRATION (Obligation) - The legal requirement citizens must fulfill
export const registrations = pgTable('registrations', {
  id: uuid('id').defaultRandom().primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  nature: varchar('nature', { length: 50 }).notNull().default('OBLIGATION'), // OBLIGATION, SERVICE, etc.
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// REGISTRY (Entity) - The authority that holds the source of truth
export const registries = pgTable('registries', {
  id: uuid('id').defaultRandom().primaryKey(),
  authority: text('authority').notNull(), // e.g., "Municipality of Lomas"
  unit: text('unit').notNull(), // e.g., "Licensing Directorate"
  logo_url: text('logo_url'),
  contact_email: text('contact_email'),
  contact_phone: text('contact_phone'),
  address: text('address'),
  latitude: decimal('latitude', { precision: 10, scale: 7 }),
  longitude: decimal('longitude', { precision: 10, scale: 7 }),
  working_hours: jsonb('working_hours'), // {monday: {open: "08:00", close: "17:00"}, ...}
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// JURISDICTION BLOCK - Links a Registration to a Registry with ordered interactions
export const jurisdictionBlocks = pgTable('jurisdiction_blocks', {
  id: uuid('id').defaultRandom().primaryKey(),
  registrationId: uuid('registration_id').notNull().references(() => registrations.id, { onDelete: 'cascade' }),
  registryId: uuid('registry_id').notNull().references(() => registries.id),
  blockOrder: integer('block_order').notNull(), // Order within the registration flow
  outputCredentialName: text('output_credential_name'), // e.g., "Zoning Certificate"
  outputCredentialValidityDays: integer('output_credential_validity_days'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// INTERACTION (Step) - Atomic actions within a jurisdiction block
export const interactions = pgTable('interactions', {
  id: uuid('id').defaultRandom().primaryKey(),
  jurisdictionBlockId: uuid('jurisdiction_block_id').notNull().references(() => jurisdictionBlocks.id, { onDelete: 'cascade' }),
  stepOrder: integer('step_order').notNull(),
  verb: varchar('verb', { length: 20 }).notNull(), // REQUEST, PAY, PRESENT, RECEIVE, OBTAIN
  title: text('title').notNull(), // e.g., "Request Technical Inspection"
  description: text('description').notNull(), // Natural language explanation
  interactionType: varchar('interaction_type', { length: 50 }).notNull(), // physical_inspection, digital, hybrid, payment
  targetAttributes: jsonb('target_attributes'), // Array of attribute names
  requirements: jsonb('requirements'), // Array of required items
  costFormula: text('cost_formula'), // e.g., "150 + (m2 * 0.10)"
  costCurrency: varchar('cost_currency', { length: 3 }).default('USD'),
  estimatedDurationMinutes: integer('estimated_duration_minutes'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// OFFICIAL - The human face of the authority (Transparency Widget)
export const officials = pgTable('officials', {
  id: uuid('id').defaultRandom().primaryKey(),
  interactionId: uuid('interaction_id').references(() => interactions.id, { onDelete: 'set null' }),
  registryId: uuid('registry_id').references(() => registries.id),
  name: text('name').notNull(),
  role: text('role').notNull(),
  photoUrl: text('photo_url'),
  email: text('email'),
  phone: text('phone'),
  isActive: integer('is_active').default(1), // Boolean: 1 = active, 0 = inactive
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// ATTRIBUTE - The data elements required across the system
export const attributes = pgTable('attributes', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull().unique(), // e.g., "safety_compliance", "tax_id"
  displayName: text('display_name').notNull(), // Human-readable name
  dataType: varchar('data_type', { length: 50 }).notNull(), // text, number, date, file, boolean
  validationRules: jsonb('validation_rules'), // JSON schema for validation
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// CREDENTIAL - The output package of structured data
export const credentials = pgTable('credentials', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull(), // Reference to user (to be implemented)
  jurisdictionBlockId: uuid('jurisdiction_block_id').notNull().references(() => jurisdictionBlocks.id),
  credentialName: text('credential_name').notNull(),
  credentialData: jsonb('credential_data').notNull(), // Structured data package
  issuedAt: timestamp('issued_at').defaultNow().notNull(),
  expiresAt: timestamp('expires_at'),
  status: varchar('status', { length: 20 }).notNull().default('active'), // active, expired, revoked
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// USER SESSION - Track user progress through registrations
export const userSessions = pgTable('user_sessions', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull(),
  registrationId: uuid('registration_id').notNull().references(() => registrations.id),
  currentBlockId: uuid('current_block_id').references(() => jurisdictionBlocks.id),
  currentStepId: uuid('current_step_id').references(() => interactions.id),
  scopeData: jsonb('scope_data'), // User's answers to the Scope Determinator
  status: varchar('status', { length: 20 }).notNull().default('in_progress'), // in_progress, completed, abandoned
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})
