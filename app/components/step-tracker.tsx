'use client'

import { useState, useEffect, useCallback } from 'react'
import { Check, Circle, RotateCcw, Trophy } from 'lucide-react'
import { motion } from 'framer-motion'

interface Step {
  number: number
  title: string
  description: string
  details?: string[]
  image?: string
  imageAlt?: string
}

interface StepTrackerProps {
  steps: Step[]
  mapId: string
  routeId?: string
}

export default function StepTracker({ steps, mapId, routeId }: StepTrackerProps) {
  const storageKey = `zombies-progress-${mapId ?? 'unknown'}${routeId ? `-${routeId}` : ''}`
  const [completed, setCompleted] = useState<Set<number>>(new Set())
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    try {
      const saved = localStorage?.getItem?.(storageKey)
      if (saved) {
        const parsed = JSON.parse(saved ?? '[]')
        setCompleted(new Set(Array.isArray(parsed) ? parsed : []))
      }
    } catch {
      // ignore
    }
  }, [storageKey])

  const toggleStep = useCallback((stepNum: number) => {
    setCompleted((prev) => {
      const next = new Set(prev)
      if (next.has(stepNum)) {
        next.delete(stepNum)
      } else {
        next.add(stepNum)
      }
      try {
        localStorage?.setItem?.(storageKey, JSON.stringify([...next]))
      } catch { /* ignore */ }
      return next
    })
  }, [storageKey])

  const resetProgress = useCallback(() => {
    setCompleted(new Set())
    try {
      localStorage?.removeItem?.(storageKey)
    } catch { /* ignore */ }
  }, [storageKey])

  const totalSteps = steps?.length ?? 0
  const completedCount = completed?.size ?? 0
  const progress = totalSteps > 0 ? (completedCount / totalSteps) * 100 : 0
  const allDone = completedCount === totalSteps && totalSteps > 0

  if (!mounted) {
    return (
      <div className="space-y-4">
        {(steps ?? []).map((step: Step) => (
          <div key={step?.number ?? 0} className="bg-[#111] rounded-xl p-6 border border-[#1a1a1a]">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#1a1a1a] flex items-center justify-center shrink-0">
                <span className="text-sm font-mono text-gray-500">{step?.number ?? 0}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-300">{step?.title ?? ''}</h3>
                <p className="text-gray-500 mt-1 text-sm">{step?.description ?? ''}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div>
      {/* Progress bar */}
      <div className="sticky top-16 z-20 bg-[#0a0a0a]/95 backdrop-blur-md py-4 mb-6 border-b border-[#1a1a1a]">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            {allDone ? (
              <Trophy className="w-5 h-5 text-yellow-400" />
            ) : (
              <Circle className="w-5 h-5 text-[#39ff14]" />
            )}
            <span className="text-sm font-medium text-gray-300">
              {allDone ? '¡Easter Egg completado!' : `Progreso: ${completedCount}/${totalSteps} pasos`}
            </span>
          </div>
          <button
            onClick={resetProgress}
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-[#ff0040] transition-colors px-2 py-1 rounded hover:bg-[#ff0040]/10"
          >
            <RotateCcw className="w-3 h-3" />
            Reiniciar
          </button>
        </div>
        <div className="w-full h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: allDone ? '#fbbf24' : 'linear-gradient(90deg, #39ff14, #0fa)' }}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-4">
        {(steps ?? []).map((step: Step, idx: number) => {
          const isComplete = completed.has(step?.number ?? -1)
          return (
            <motion.div
              key={step?.number ?? idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`rounded-xl p-6 border transition-all duration-300 cursor-pointer ${
                isComplete
                  ? 'bg-[#39ff14]/5 border-[#39ff14]/30'
                  : 'bg-[#111] border-[#1a1a1a] hover:border-[#39ff14]/20 hover:bg-[#111]/80'
              }`}
              onClick={() => toggleStep(step?.number ?? 0)}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all ${
                    isComplete
                      ? 'bg-[#39ff14] text-black check-animate'
                      : 'bg-[#1a1a1a] text-gray-500 hover:bg-[#222]'
                  }`}
                >
                  {isComplete ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <span className="text-sm font-mono">{step?.number ?? 0}</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className={`text-lg font-bold transition-colors ${
                    isComplete ? 'text-[#39ff14]' : 'text-gray-200'
                  }`}>
                    {step?.title ?? ''}
                  </h3>
                  <p className={`mt-1 text-sm leading-relaxed ${
                    isComplete ? 'text-gray-400' : 'text-gray-400'
                  }`}>
                    {step?.description ?? ''}
                  </p>
                  {(step?.details?.length ?? 0) > 0 && (
                    <ul className="mt-3 space-y-1">
                      {(step?.details ?? []).map((detail: string, dIdx: number) => (
                        <li key={dIdx} className="text-sm text-gray-500 flex items-start gap-2">
                          <span className="text-[#39ff14] mt-1">•</span>
                          {detail ?? ''}
                        </li>
                      ))}
                    </ul>
                  )}
                  {step?.image && (
                    <div className="mt-4 relative aspect-video rounded-lg overflow-hidden bg-[#1a1a1a]">
                      <img
                        src={step.image}
                        alt={step?.imageAlt ?? step?.title ?? 'Paso del Easter Egg'}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
