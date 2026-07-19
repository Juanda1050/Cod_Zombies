'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Users, Target, Clock } from 'lucide-react'

interface MapHeroProps {
  title: string
  subtitle: string
  description: string
  backgroundImage: string
  players?: string
  difficulty?: string
  duration?: string
}

export default function MapHero({ title, subtitle, description, backgroundImage, players, difficulty, duration }: MapHeroProps) {
  return (
    <div className="relative min-h-[70vh] flex items-end">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${backgroundImage ?? ''})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 pb-12 pt-32 w-full">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-[#39ff14] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al inicio
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#39ff14] text-sm font-mono tracking-widest uppercase mb-2 block">
            {subtitle ?? ''}
          </span>
          <h1 className="font-horror text-5xl sm:text-7xl text-white mb-4 tracking-wider">
            {title ?? ''}
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed mb-6">
            {description ?? ''}
          </p>

          {/* Meta info */}
          <div className="flex flex-wrap gap-4">
            {players && (
              <div className="flex items-center gap-2 bg-[#111]/80 backdrop-blur-sm px-4 py-2 rounded-lg border border-[#1a1a1a]">
                <Users className="w-4 h-4 text-[#39ff14]" />
                <span className="text-sm text-gray-300">{players}</span>
              </div>
            )}
            {difficulty && (
              <div className="flex items-center gap-2 bg-[#111]/80 backdrop-blur-sm px-4 py-2 rounded-lg border border-[#1a1a1a]">
                <Target className="w-4 h-4 text-[#ff0040]" />
                <span className="text-sm text-gray-300">{difficulty}</span>
              </div>
            )}
            {duration && (
              <div className="flex items-center gap-2 bg-[#111]/80 backdrop-blur-sm px-4 py-2 rounded-lg border border-[#1a1a1a]">
                <Clock className="w-4 h-4 text-yellow-400" />
                <span className="text-sm text-gray-300">{duration}</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
