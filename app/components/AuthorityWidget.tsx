'use client'

import { motion } from 'framer-motion'
import {
  Building2,
  MapPin,
  Mail,
  Phone,
  Clock,
  ExternalLink,
  Navigation,
} from 'lucide-react'
import { isRegistryOpen, getMapLink } from '@/app/lib/utils'
import type { Registry, Official, Location } from '@/app/types'

/**
 * Authority Widget Component
 * COLUMN 3: The Humanized Authority (Vital)
 * Implements PRD Section 3.2 - The transparency widget that builds trust
 */

interface AuthorityWidgetProps {
  registry: Registry
  official?: Official
  location?: Location
}

export default function AuthorityWidget({
  registry,
  official,
  location,
}: AuthorityWidgetProps) {
  const isOpen = isRegistryOpen(registry.workingHours as any)

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-gray-900 mb-4">
        Authority Information
      </h2>

      {/* Registry Authority Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border-2 border-gray-200 rounded-lg p-6"
      >
        {/* Logo & Name */}
        <div className="flex items-start gap-4 mb-4">
          {registry.logoUrl ? (
            <img
              src={registry.logoUrl}
              alt={registry.authority}
              className="w-16 h-16 object-contain"
            />
          ) : (
            <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
              <Building2 className="w-8 h-8 text-gray-400" />
            </div>
          )}

          <div className="flex-1">
            <h3 className="font-bold text-gray-900 text-lg mb-1">
              {registry.authority}
            </h3>
            <p className="text-sm text-gray-600">{registry.unit}</p>
          </div>
        </div>

        {/* Status Indicator */}
        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">Status:</span>
            <span
              className={`text-sm font-bold ${
                isOpen ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {isOpen ? 'Open now' : 'Closed'}
            </span>
          </div>
        </div>

        {/* Contact Information */}
        {(registry.contactEmail || registry.contactPhone) && (
          <div className="space-y-2 mb-4">
            {registry.contactEmail && (
              <a
                href={`mailto:${registry.contactEmail}`}
                className="flex items-center gap-2 text-sm text-gray-700 hover:text-rwanda-blue transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{registry.contactEmail}</span>
              </a>
            )}

            {registry.contactPhone && (
              <a
                href={`tel:${registry.contactPhone}`}
                className="flex items-center gap-2 text-sm text-gray-700 hover:text-rwanda-blue transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{registry.contactPhone}</span>
              </a>
            )}
          </div>
        )}

        {/* Location */}
        {registry.address && (
          <div className="space-y-2">
            <div className="flex items-start gap-2 text-sm text-gray-700">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{registry.address}</span>
            </div>
          </div>
        )}
      </motion.div>

      {/* Official's Card - The Human Face */}
      {official && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-blue-50 to-green-50 border-2 border-rwanda-blue rounded-lg p-6"
        >
          <div className="text-xs font-semibold text-rwanda-blue uppercase mb-3">
            Your Contact Person
          </div>

          <div className="flex items-start gap-4 mb-4">
            {/* Real Photo (Avatar) */}
            {official.photoUrl ? (
              <img
                src={official.photoUrl}
                alt={official.name}
                className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-rwanda-blue text-white flex items-center justify-center text-2xl font-bold border-4 border-white shadow-lg">
                {official.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .toUpperCase()}
              </div>
            )}

            <div className="flex-1">
              <h4 className="font-bold text-gray-900 text-lg mb-1">
                {official.name}
              </h4>
              <p className="text-sm text-gray-600 mb-3">{official.role}</p>

              {/* Direct Contact Buttons */}
              <div className="flex gap-2">
                {official.email && (
                  <a
                    href={`mailto:${official.email}`}
                    className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-1"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Email
                  </a>
                )}

                {official.phone && (
                  <a
                    href={`tel:${official.phone}`}
                    className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-1"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Embedded Map */}
      {location && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white border-2 border-gray-200 rounded-lg overflow-hidden"
        >
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-gray-700" />
                <span className="font-semibold text-gray-900">Location</span>
              </div>

              <a
                href={getMapLink(location.latitude, location.longitude)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm text-rwanda-blue hover:underline"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Map Preview */}
          <div className="relative h-48 bg-gray-100">
            <iframe
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0 }}
              src={`https://www.google.com/maps/embed/v1/place?key=${
                process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || 'YOUR_API_KEY'
              }&q=${location.latitude},${location.longitude}&zoom=15`}
              allowFullScreen
            />
          </div>

          <div className="p-3 bg-gray-50 text-sm text-gray-600">
            {location.address}
          </div>
        </motion.div>
      )}
    </div>
  )
}
