import ProcedureTimeline from '@/app/components/ProcedureTimeline'
import StepDetailCard from '@/app/components/StepDetailCard'
import AuthorityWidget from '@/app/components/AuthorityWidget'
import type { Registration, JurisdictionBlock } from '@/app/types'

/**
 * Registration Detail Page
 * Demonstrates the 3-column Rwanda-style interface
 * - Column 1: The Journey (Timeline)
 * - Column 2: The Narrative (Step details)
 * - Column 3: The Humanized Authority (Transparency widget)
 */

async function getRegistration(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/registrations/${id}`, {
    cache: 'no-store',
  })

  if (!res.ok) {
    throw new Error('Failed to fetch registration')
  }

  return res.json()
}

export default async function RegistrationPage({
  params,
}: {
  params: { id: string }
}) {
  try {
    const { data } = await getRegistration(params.id)

    // Default to first block and first interaction
    const currentBlock = data.jurisdictionsFlow[0]
    const currentInteraction = currentBlock.interactions[0]

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {data.title}
            </h1>
            <p className="text-gray-600">{data.description}</p>
          </header>

          {/* 3-Column Layout */}
          <div className="grid grid-cols-12 gap-6">
            {/* COLUMN 1: The Journey (Navigation) */}
            <div className="col-span-12 lg:col-span-3">
              <div className="sticky top-4">
                <ProcedureTimeline
                  blocks={data.jurisdictionsFlow}
                  currentBlockId={currentBlock.id}
                  currentStepId={currentInteraction.id}
                />
              </div>
            </div>

            {/* COLUMN 2: The Narrative (Core Content) */}
            <div className="col-span-12 lg:col-span-6">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <StepDetailCard
                  interaction={currentInteraction}
                  blockInfo={{
                    registry: currentBlock.registry,
                    outputCredential: currentBlock.outputCredential,
                  }}
                />
              </div>
            </div>

            {/* COLUMN 3: The Humanized Authority (Vital) */}
            <div className="col-span-12 lg:col-span-3">
              <div className="sticky top-4">
                <AuthorityWidget
                  registry={currentBlock.registry}
                  official={currentInteraction.official}
                  location={currentInteraction.location}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  } catch (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Registration Not Found
          </h1>
          <p className="text-gray-600 mb-6">
            The registration you're looking for doesn't exist or hasn't been
            created yet.
          </p>
          <a
            href="/"
            className="inline-block px-6 py-3 bg-rwanda-blue text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Return Home
          </a>
        </div>
      </div>
    )
  }
}
