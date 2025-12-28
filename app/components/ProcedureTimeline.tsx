'use client'

import { motion } from 'framer-motion'
import { Building2, CheckCircle2, Circle, Lock } from 'lucide-react'
import { cn, getStatusIcon } from '@/app/lib/utils'
import type { JurisdictionBlock } from '@/app/types'

/**
 * Procedure Timeline Component
 * COLUMN 1: The Journey (Navigation)
 * Implements PRD Section 3.2 - Shows the list of registries to visit
 */

interface ProcedureTimelineProps {
  blocks: JurisdictionBlock[]
  currentBlockId?: string
  currentStepId?: string
  onBlockClick?: (blockId: string) => void
}

export default function ProcedureTimeline({
  blocks,
  currentBlockId,
  onBlockClick,
}: ProcedureTimelineProps) {
  const getBlockStatus = (
    block: JurisdictionBlock
  ): 'completed' | 'in_progress' | 'locked' => {
    if (block.id === currentBlockId) return 'in_progress'
    // In production, check if all interactions are completed
    return 'locked'
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Your Journey</h2>

      {blocks.map((block, index) => {
        const status = getBlockStatus(block)
        const isActive = block.id === currentBlockId

        return (
          <motion.div
            key={block.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {/* Jurisdiction Change Indicator */}
            {index > 0 && (
              <div className="flex items-center gap-2 py-2 px-3 mb-2 bg-amber-50 rounded-lg text-sm text-amber-800">
                <Building2 className="w-4 h-4" />
                <span className="font-medium">Changing Jurisdiction</span>
              </div>
            )}

            {/* Block Card */}
            <button
              onClick={() => onBlockClick?.(block.id)}
              className={cn(
                'w-full text-left p-4 rounded-lg border-2 transition-all',
                isActive
                  ? 'border-rwanda-blue bg-blue-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              )}
            >
              <div className="flex items-start gap-3">
                {/* Status Icon */}
                <div className="mt-1 flex-shrink-0">
                  {status === 'completed' && (
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  )}
                  {status === 'in_progress' && (
                    <Circle className="w-6 h-6 text-yellow-600 fill-current" />
                  )}
                  {status === 'locked' && (
                    <Lock className="w-6 h-6 text-gray-400" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xl">{getStatusIcon(status)}</span>
                    <span className="text-xs font-medium text-gray-500">
                      STEP {index + 1}
                    </span>
                  </div>

                  <h3 className="font-semibold text-gray-900 mb-1">
                    {block.registry.authority}
                  </h3>

                  <p className="text-sm text-gray-600 mb-2">
                    {block.registry.unit}
                  </p>

                  {/* Credential Preview */}
                  {block.outputCredential && (
                    <div className="mt-2 pt-2 border-t border-gray-200">
                      <div className="text-xs text-gray-500">
                        Credential to obtain:
                      </div>
                      <div className="text-sm font-medium text-rwanda-blue">
                        {block.outputCredential.name}
                      </div>
                    </div>
                  )}

                  {/* Progress Indicator */}
                  <div className="mt-3 flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-1.5">
                      <div
                        className={cn(
                          'h-1.5 rounded-full transition-all',
                          status === 'completed'
                            ? 'bg-green-600 w-full'
                            : status === 'in_progress'
                            ? 'bg-yellow-600 w-1/2'
                            : 'bg-gray-300 w-0'
                        )}
                      />
                    </div>
                    <span className="text-xs text-gray-500">
                      {block.interactions.length} steps
                    </span>
                  </div>
                </div>
              </div>
            </button>
          </motion.div>
        )
      })}
    </div>
  )
}
