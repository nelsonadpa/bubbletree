'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

/**
 * Scope Determinator Component
 * The conversational wizard that replaces traditional search bars
 * Implements the "Scope Determinator" from PRD Section 3.1
 */

interface Question {
  id: string
  text: string
  type: 'text' | 'boolean' | 'choice'
  choices?: string[]
}

export default function ScopeDeterminator() {
  const [intent, setIntent] = useState('')
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, any>>({})
  const [started, setStarted] = useState(false)

  // Sample questions - in production, these would be dynamically generated
  const questions: Question[] = [
    {
      id: 'business_type',
      text: 'What type of business are you planning to open?',
      type: 'choice',
      choices: ['Restaurant', 'Retail Store', 'Service Business', 'Manufacturing'],
    },
    {
      id: 'alcohol',
      text: 'Will you be selling alcohol?',
      type: 'boolean',
    },
    {
      id: 'premises_size',
      text: 'Is your premises larger than 100 square meters?',
      type: 'boolean',
    },
  ]

  const handleStart = () => {
    if (intent.trim()) {
      setStarted(true)
    }
  }

  const handleAnswer = (answer: any) => {
    setAnswers({ ...answers, [questions[currentQuestionIndex].id]: answer })

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      // All questions answered - redirect to procedure
      console.log('Scope complete:', { intent, answers })
      // In production: navigate to /registration/[id] with scope data
    }
  }

  if (!started) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto"
      >
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-8 h-8 text-rwanda-blue" />
            <h2 className="text-2xl font-bold text-gray-900">
              What would you like to do?
            </h2>
          </div>

          <p className="text-gray-600 mb-6">
            Tell us your intent, and we'll guide you through the right process
          </p>

          <div className="space-y-4">
            <input
              type="text"
              value={intent}
              onChange={(e) => setIntent(e.target.value)}
              placeholder='e.g., "I want to open a restaurant"'
              className="w-full px-4 py-4 text-lg border-2 border-gray-200 rounded-lg focus:border-rwanda-blue focus:outline-none"
              onKeyPress={(e) => e.key === 'Enter' && handleStart()}
            />

            <button
              onClick={handleStart}
              disabled={!intent.trim()}
              className="w-full bg-rwanda-blue text-white py-4 rounded-lg font-semibold hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors"
            >
              Get Started
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-rwanda-blue transition-colors text-left">
              <div className="font-semibold text-gray-900">
                Start a Business
              </div>
              <div className="text-sm text-gray-600 mt-1">
                Register and license your new venture
              </div>
            </button>

            <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-rwanda-blue transition-colors text-left">
              <div className="font-semibold text-gray-900">Get a Permit</div>
              <div className="text-sm text-gray-600 mt-1">
                Construction, operation, or special permits
              </div>
            </button>

            <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-rwanda-blue transition-colors text-left">
              <div className="font-semibold text-gray-900">
                Register Property
              </div>
              <div className="text-sm text-gray-600 mt-1">
                Land, vehicle, or asset registration
              </div>
            </button>
          </div>
        </div>
      </motion.div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto"
    >
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="text-sm text-gray-500">
              Question {currentQuestionIndex + 1} of {questions.length}
            </div>
            <div className="flex-1 bg-gray-200 rounded-full h-2">
              <div
                className="bg-rwanda-blue h-2 rounded-full transition-all"
                style={{
                  width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
                }}
              />
            </div>
          </div>

          <h3 className="text-2xl font-bold text-gray-900">
            {currentQuestion.text}
          </h3>
        </div>

        {currentQuestion.type === 'boolean' && (
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => handleAnswer(true)}
              className="p-6 border-2 border-gray-200 rounded-lg hover:border-rwanda-blue hover:bg-blue-50 transition-colors font-semibold"
            >
              Yes
            </button>
            <button
              onClick={() => handleAnswer(false)}
              className="p-6 border-2 border-gray-200 rounded-lg hover:border-rwanda-blue hover:bg-blue-50 transition-colors font-semibold"
            >
              No
            </button>
          </div>
        )}

        {currentQuestion.type === 'choice' && currentQuestion.choices && (
          <div className="grid grid-cols-1 gap-3">
            {currentQuestion.choices.map((choice) => (
              <button
                key={choice}
                onClick={() => handleAnswer(choice)}
                className="p-4 border-2 border-gray-200 rounded-lg hover:border-rwanda-blue hover:bg-blue-50 transition-colors text-left font-medium"
              >
                {choice}
              </button>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}
