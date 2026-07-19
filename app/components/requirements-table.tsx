'use client'

import { motion } from 'framer-motion'
import { Shield, Wrench } from 'lucide-react'

interface Requirement {
  item: string
  description: string
}

interface RequirementsTableProps {
  title: string
  requirements: Requirement[]
}

export default function RequirementsTable({ title, requirements }: RequirementsTableProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-xl border border-[#39ff14]/20 bg-[#111] overflow-hidden"
    >
      <div className="px-6 py-4 bg-[#39ff14]/5 border-b border-[#39ff14]/20 flex items-center gap-3">
        <Shield className="w-5 h-5 text-[#39ff14]" />
        <h3 className="font-bold text-lg text-[#39ff14]">{title ?? 'Requisitos'}</h3>
      </div>
      <div className="divide-y divide-[#1a1a1a]">
        {(requirements ?? []).map((req: Requirement, i: number) => (
          <div key={i} className="px-6 py-4 flex items-start gap-4 hover:bg-[#1a1a1a]/50 transition-colors">
            <Wrench className="w-4 h-4 text-[#39ff14] mt-1 shrink-0" />
            <div>
              <span className="font-medium text-gray-200">{req?.item ?? ''}</span>
              <p className="text-sm text-gray-500 mt-0.5">{req?.description ?? ''}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
