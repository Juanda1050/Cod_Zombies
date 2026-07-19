'use client'

export default function FogEffect() {
  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {/* Top fog */}
      <div className="fog-layer absolute -top-1/4 -left-1/4 w-[150%] h-[60%] bg-gradient-radial from-[#39ff14]/[0.03] via-transparent to-transparent opacity-50" />
      <div className="fog-layer-2 absolute -bottom-1/4 -right-1/4 w-[150%] h-[60%] bg-gradient-radial from-[#8b0000]/[0.04] via-transparent to-transparent opacity-40" />
    </div>
  )
}
