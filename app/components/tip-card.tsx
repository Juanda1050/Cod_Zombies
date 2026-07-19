'use client'

import { motion } from 'framer-motion'
import { Lightbulb, AlertTriangle, Info, Zap } from 'lucide-react'

interface TipCardProps {
  tips: string[]
  variant?: 'tips' | 'warning' | 'info'
  title?: string
}

const variants = {
  tips: {
    icon: Lightbulb,
    border: 'border-yellow-500/30',
    bg: 'bg-yellow-500/5',
    iconColor: 'text-yellow-400',
    titleColor: 'text-yellow-400',
  },
  warning: {
    icon: AlertTriangle,
    border: 'border-[#ff0040]/30',
    bg: 'bg-[#ff0040]/5',
    iconColor: 'text-[#ff0040]',
    titleColor: 'text-[#ff0040]',
  },
  info: {
    icon: Info,
    border: 'border-[#39ff14]/30',
    bg: 'bg-[#39ff14]/5',
    iconColor: 'text-[#39ff14]',
    titleColor: 'text-[#39ff14]',
  },
}

export default function TipCard({ tips, variant = 'tips', title }: TipCardProps) {
  const v = variants?.[variant] ?? variants.tips
  const Icon = v?.icon ?? Lightbulb

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`rounded-xl p-6 border ${v?.border ?? ''} ${v?.bg ?? ''}`}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-lg ${v?.bg ?? ''}`}>
          <Icon className={`w-5 h-5 ${v?.iconColor ?? ''}`} />
        </div>
        <h3 className={`font-bold text-lg ${v?.titleColor ?? ''}`}>
          {title ?? (variant === 'tips' ? 'Consejos' : variant === 'warning' ? 'Advertencia' : 'Información')}
        </h3>
      </div>
      <ul className="space-y-2">
        {(tips ?? []).map((tip: string, i: number) => (
          <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
            <Zap className={`w-3 h-3 mt-1 shrink-0 ${v?.iconColor ?? ''}`} />
            <span>{tip ?? ''}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}
