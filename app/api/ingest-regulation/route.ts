import { NextRequest, NextResponse } from 'next/server'
import { ingestRegulation, validateRegistrationJSON } from '@/backend/services/ai-ingestion'
import { db } from '@/database/client'
import { registrations, registries, jurisdictionBlocks, interactions, officials } from '@/database/schema'

/**
 * POST /api/ingest-regulation
 * Receives raw regulatory text, processes it with AI, and stores in database
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { text } = body

    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { error: 'Missing or invalid "text" field in request body' },
        { status: 400 }
      )
    }

    // Step 1: Use AI to parse the regulation
    console.log('Processing regulation with AI...')
    const parsedData = await ingestRegulation(text)

    // Step 2: Validate the structure
    if (!validateRegistrationJSON(parsedData)) {
      return NextResponse.json(
        { error: 'AI returned invalid JSON structure' },
        { status: 500 }
      )
    }

    // Step 3: Store in database
    console.log('Storing in database...')

    // Create the registration
    const [registration] = await db
      .insert(registrations)
      .values({
        title: parsedData.title,
        description: `Registration for ${parsedData.title}`,
        nature: parsedData.nature || 'OBLIGATION',
      })
      .returning()

    // Process each jurisdiction block
    for (const block of parsedData.jurisdictions_flow) {
      // Create or find the registry
      const [registry] = await db
        .insert(registries)
        .values({
          authority: block.registry_authority,
          unit: block.registry_unit,
        })
        .onConflictDoNothing()
        .returning()

      // Create the jurisdiction block
      const [jurisdictionBlock] = await db
        .insert(jurisdictionBlocks)
        .values({
          registrationId: registration.id,
          registryId: registry.id,
          blockOrder: parsedData.jurisdictions_flow.indexOf(block),
          outputCredentialName: block.output_credential?.name,
          outputCredentialValidityDays: block.output_credential?.validity_days,
        })
        .returning()

      // Create interactions
      for (const step of block.interactions) {
        const [interaction] = await db
          .insert(interactions)
          .values({
            jurisdictionBlockId: jurisdictionBlock.id,
            stepOrder: block.interactions.indexOf(step),
            verb: step.verb,
            title: step.title,
            description: step.description,
            interactionType: step.interaction_type,
            targetAttributes: step.target_attributes,
            requirements: step.requirements,
            costFormula: step.cost?.formula,
            costCurrency: step.cost?.currency,
          })
          .returning()

        // Create official if present
        if (step.official_in_charge) {
          await db.insert(officials).values({
            interactionId: interaction.id,
            registryId: registry.id,
            name: step.official_in_charge.name,
            role: step.official_in_charge.role,
            photoUrl: step.official_in_charge.photo_url,
          })
        }
      }
    }

    return NextResponse.json({
      success: true,
      registrationId: registration.id,
      message: 'Regulation successfully ingested and stored',
    })
  } catch (error) {
    console.error('Error in ingest-regulation:', error)
    return NextResponse.json(
      { error: `Failed to ingest regulation: ${error}` },
      { status: 500 }
    )
  }
}
