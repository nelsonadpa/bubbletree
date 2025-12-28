import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/database/client'
import {
  registrations,
  jurisdictionBlocks,
  registries,
  interactions,
  officials,
} from '@/database/schema'
import { eq } from 'drizzle-orm'

/**
 * GET /api/registrations/[id]
 * Returns a complete registration with all jurisdiction blocks, interactions, and officials
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    // Fetch the registration
    const [registration] = await db
      .select()
      .from(registrations)
      .where(eq(registrations.id, id))

    if (!registration) {
      return NextResponse.json(
        { error: 'Registration not found' },
        { status: 404 }
      )
    }

    // Fetch jurisdiction blocks
    const blocks = await db
      .select()
      .from(jurisdictionBlocks)
      .where(eq(jurisdictionBlocks.registrationId, id))

    // Fetch details for each block
    const blocksWithDetails = await Promise.all(
      blocks.map(async (block) => {
        // Get registry
        const [registry] = await db
          .select()
          .from(registries)
          .where(eq(registries.id, block.registryId))

        // Get interactions
        const blockInteractions = await db
          .select()
          .from(interactions)
          .where(eq(interactions.jurisdictionBlockId, block.id))

        // Get officials for each interaction
        const interactionsWithOfficials = await Promise.all(
          blockInteractions.map(async (interaction) => {
            const [official] = await db
              .select()
              .from(officials)
              .where(eq(officials.interactionId, interaction.id))

            return {
              ...interaction,
              official: official || null,
            }
          })
        )

        return {
          ...block,
          registry,
          interactions: interactionsWithOfficials,
        }
      })
    )

    return NextResponse.json({
      success: true,
      data: {
        ...registration,
        jurisdictionsFlow: blocksWithDetails,
      },
    })
  } catch (error) {
    console.error('Error fetching registration:', error)
    return NextResponse.json(
      { error: `Failed to fetch registration: ${error}` },
      { status: 500 }
    )
  }
}
