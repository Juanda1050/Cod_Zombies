'use client'

import { Skull } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-[#1a1a1a] bg-[#0a0a0a] mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Skull className="w-5 h-5 text-[#39ff14]" />
            <span className="font-horror text-[#39ff14] text-sm tracking-wider">BO2 ZOMBIES</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/" className="text-sm text-gray-500 hover:text-[#39ff14] transition-colors">Inicio</Link>
            <Link href="/origins" className="text-sm text-gray-500 hover:text-[#39ff14] transition-colors">Origins</Link>
            <Link href="/buried" className="text-sm text-gray-500 hover:text-[#39ff14] transition-colors">Buried</Link>
          </div>
          <p className="text-xs text-gray-600">Guía no oficial — solo fines educativos</p>
        </div>
      </div>
    </footer>
  )
}
