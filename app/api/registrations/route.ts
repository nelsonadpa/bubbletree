import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/database/client'
import { registrations } from '@/database/schema'

/**
 * GET /api/registrations
 * Returns all available registrations
 */
export async function GET(request: NextRequest) {
  try {
    const allRegistrations = await db.select().from(registrations)

    return NextResponse.json({
      success: true,
      data: allRegistrations,
    })
  } catch (error) {
    console.error('Error fetching registrations:', error)
    return NextResponse.json(
      { error: `Failed to fetch registrations: ${error}` },
      { status: 500 }
    )
  }
}
