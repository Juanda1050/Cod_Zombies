'use client'

import { motion } from 'framer-motion'
import { Trophy, Star, Sparkles } from 'lucide-react'

interface RewardCardProps {
  title: string
  rewards: string[]
}

export default function RewardCard({ title, rewards }: RewardCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="rounded-xl p-6 border border-yellow-500/30 bg-gradient-to-br from-yellow-500/10 via-[#111] to-[#0a0a0a] relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 rounded-full blur-3xl" />
      <div className="relative">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-yellow-500/10">
            <Trophy className="w-6 h-6 text-yellow-400" />
          </div>
          <h3 className="font-bold text-xl text-yellow-400">{title ?? 'Recompensas'}</h3>
        </div>
        <ul className="space-y-3">
          {(rewards ?? []).map((reward: string, i: number) => (
            <li key={i} className="flex items-start gap-3 text-gray-300">
              <Star className="w-4 h-4 text-yellow-400 mt-0.5 shrink-0" />
              <span>{reward ?? ''}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}
