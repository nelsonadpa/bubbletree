import Anthropic from '@anthropic-ai/sdk'
import { readFileSync } from 'fs'
import { join } from 'path'

/**
 * AI Ingestion Service
 * Transforms raw regulatory text into structured JSON using the 2025 Glossary
 */

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
})

// Load the system prompt
const SYSTEM_PROMPT = readFileSync(
  join(process.cwd(), 'backend/prompts/regulatory_parser.txt'),
  'utf-8'
)

export interface RegistrationServiceJSON {
  id: string
  title: string
  nature: string
  jurisdictions_flow: JurisdictionBlock[]
}

export interface JurisdictionBlock {
  id: string
  registry_authority: string
  registry_unit: string
  interactions: Interaction[]
  output_credential?: {
    name: string
    validity_days: number
  }
}

export interface Interaction {
  step_id: string
  verb: 'REQUEST' | 'PAY' | 'PRESENT' | 'RECEIVE' | 'OBTAIN'
  title: string
  description: string
  interaction_type: 'physical_inspection' | 'digital' | 'hybrid' | 'payment'
  target_attributes: string[]
  requirements: string[]
  cost?: {
    formula: string
    currency: string
  }
  official_in_charge?: {
    name: string
    role: string
    photo_url?: string
  }
  location?: {
    lat: number
    lng: number
    address: string
  }
}

/**
 * Ingest raw regulatory text and convert to structured JSON
 */
export async function ingestRegulation(
  rawText: string
): Promise<RegistrationServiceJSON> {
  try {
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-5-20250929',
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: `Please convert the following regulatory text into the structured JSON format:\n\n${rawText}`,
        },
      ],
    })

    // Extract the JSON from the response
    const textContent = response.content[0]
    if (textContent.type !== 'text') {
      throw new Error('Unexpected response type from AI')
    }

    // Parse the JSON response
    const jsonMatch = textContent.text.match(/```json\n([\s\S]*?)\n```/)
    const jsonText = jsonMatch ? jsonMatch[1] : textContent.text

    const parsed = JSON.parse(jsonText)
    return parsed as RegistrationServiceJSON
  } catch (error) {
    console.error('Error in AI ingestion:', error)
    throw new Error(`Failed to ingest regulation: ${error}`)
  }
}

/**
 * Validate the structure of the ingested JSON
 */
export function validateRegistrationJSON(
  data: any
): data is RegistrationServiceJSON {
  if (!data.id || !data.title || !data.jurisdictions_flow) {
    return false
  }

  if (!Array.isArray(data.jurisdictions_flow)) {
    return false
  }

  for (const block of data.jurisdictions_flow) {
    if (!block.registry_authority || !block.interactions) {
      return false
    }

    if (!Array.isArray(block.interactions)) {
      return false
    }

    for (const interaction of block.interactions) {
      if (!interaction.verb || !interaction.title) {
        return false
      }

      const validVerbs = ['REQUEST', 'PAY', 'PRESENT', 'RECEIVE', 'OBTAIN']
      if (!validVerbs.includes(interaction.verb)) {
        return false
      }
    }
  }

  return true
}
