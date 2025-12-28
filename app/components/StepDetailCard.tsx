'use client'

import { motion } from 'framer-motion'
import {
  CheckCircle2,
  Clock,
  CreditCard,
  FileText,
  Award,
} from 'lucide-react'
import { formatCost } from '@/app/lib/utils'
import type { Interaction, OutputCredential, Registry } from '@/app/types'

/**
 * Step Detail Card Component
 * COLUMN 2: The Narrative (Core Content)
 * Implements PRD Section 3.2 - Shows the friendly narrative of the current step
 */

interface StepDetailCardProps {
  interaction: Interaction
  blockInfo: {
    registry: Registry
    outputCredential?: OutputCredential
  }
}

export default function StepDetailCard({
  interaction,
  blockInfo,
}: StepDetailCardProps) {
  return (
    <div className="space-y-6">
      {/* Step Title - Infinitive Verb + Object */}
      <div>
        <div className="inline-block px-3 py-1 bg-rwanda-blue text-white text-sm font-medium rounded-full mb-3">
          {interaction.verb}
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {interaction.title}
        </h1>
      </div>

      {/* Description - Natural Language */}
      <div className="prose prose-lg max-w-none">
        <p className="text-gray-700 leading-relaxed">{interaction.description}</p>
      </div>

      {/* Metadata Cards */}
      <div className="grid grid-cols-2 gap-4">
        {/* Cost */}
        {interaction.cost && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-green-50 border border-green-200 rounded-lg"
          >
            <div className="flex items-center gap-2 mb-2">
              <CreditCard className="w-5 h-5 text-green-600" />
              <span className="font-semibold text-green-900">Cost</span>
            </div>
            <div className="text-2xl font-bold text-green-700">
              {formatCost(interaction.cost.formula, interaction.cost.currency)}
            </div>
          </motion.div>
        )}

        {/* Duration */}
        {interaction.estimatedDurationMinutes && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="p-4 bg-blue-50 border border-blue-200 rounded-lg"
          >
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-blue-600" />
              <span className="font-semibold text-blue-900">Duration</span>
            </div>
            <div className="text-2xl font-bold text-blue-700">
              {interaction.estimatedDurationMinutes} min
            </div>
          </motion.div>
        )}
      </div>

      {/* Requirements Card - Interactive Checklist */}
      {interaction.requirements && interaction.requirements.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white border-2 border-gray-200 rounded-lg p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5 text-gray-700" />
            <h3 className="font-semibold text-gray-900">
              What You'll Need
            </h3>
          </div>

          <ul className="space-y-3">
            {interaction.requirements.map((requirement, index) => (
              <li key={index} className="flex items-start gap-3">
                <input
                  type="checkbox"
                  className="mt-1 w-5 h-5 text-rwanda-blue rounded focus:ring-rwanda-blue"
                />
                <span className="text-gray-700">{requirement}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      )}

      {/* Target Attributes */}
      {interaction.targetAttributes && interaction.targetAttributes.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-purple-50 border border-purple-200 rounded-lg p-6"
        >
          <h3 className="font-semibold text-purple-900 mb-3">
            Information Collected
          </h3>
          <div className="flex flex-wrap gap-2">
            {interaction.targetAttributes.map((attr, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-white border border-purple-200 rounded-full text-sm text-purple-700"
              >
                {attr.replace(/_/g, ' ')}
              </span>
            ))}
          </div>
        </motion.div>
      )}

      {/* Credential Card - Visual Preview (NOT generic PDF icon) */}
      {blockInfo.outputCredential && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-rwanda-blue to-rwanda-green text-white rounded-lg p-6"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <Award className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <div className="text-sm opacity-90 mb-1">
                Upon completion, you will obtain:
              </div>
              <h3 className="text-2xl font-bold mb-2">
                {blockInfo.outputCredential.name}
              </h3>
              <div className="flex items-center gap-2 text-sm opacity-90">
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  Valid for {blockInfo.outputCredential.validityDays} days
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Action Button */}
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="w-full bg-rwanda-blue text-white py-4 rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
      >
        Complete This Step
        <CheckCircle2 className="w-5 h-5" />
      </motion.button>
    </div>
  )
}
