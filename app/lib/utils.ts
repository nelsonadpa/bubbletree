import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Utility function to merge Tailwind CSS classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Check if a registry is currently open based on working hours
 */
export function isRegistryOpen(
  workingHours?: Record<string, { open: string; close: string; closed?: boolean }>
): boolean {
  if (!workingHours) return false

  const now = new Date()
  const dayName = now.toLocaleDateString('en-US', { weekday: 'lowercase' })
  const currentTime = now.toTimeString().slice(0, 5) // HH:MM format

  const todaySchedule = workingHours[dayName]
  if (!todaySchedule || todaySchedule.closed) return false

  return currentTime >= todaySchedule.open && currentTime <= todaySchedule.close
}

/**
 * Format currency with formula
 */
export function formatCost(formula: string, currency: string = 'USD'): string {
  return `${formula} ${currency}`
}

/**
 * Get Google Maps link for location
 */
export function getMapLink(lat: number, lng: number): string {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
}

/**
 * Get status color based on step status
 */
export function getStatusColor(status: 'completed' | 'in_progress' | 'locked'): string {
  switch (status) {
    case 'completed':
      return 'text-green-600 bg-green-100'
    case 'in_progress':
      return 'text-yellow-600 bg-yellow-100'
    case 'locked':
      return 'text-gray-400 bg-gray-100'
  }
}

/**
 * Get status icon based on step status
 */
export function getStatusIcon(status: 'completed' | 'in_progress' | 'locked'): string {
  switch (status) {
    case 'completed':
      return '🟢'
    case 'in_progress':
      return '🟡'
    case 'locked':
      return '🔒'
  }
}
