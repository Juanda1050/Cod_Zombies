'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Skull, Map, ChevronRight, Swords, Crosshair, Users, Zap } from 'lucide-react'
import Navbar from './navbar'
import Particles from './particles'
import FogEffect from './fog-effect'
import Footer from './footer'

const maps = [
  {
    id: 'origins',
    name: 'Origins',
    easterEgg: 'Little Lost Girl',
    description: 'Construye y mejora los cuatro Bastones Elementales, coordina los robots gigantes y libera a Samantha en este épico Easter Egg de 8 pasos.',
    image: 'https://i.ytimg.com/vi/GRnMHqryLzw/maxresdefault.jpg',
    players: 'Solo / Equipo',
    difficulty: 'Alta',
    steps: 8,
    color: '#39ff14',
  },
  {
    id: 'buried',
    name: 'Buried',
    easterEgg: 'Mined Games',
    description: 'Elige entre la ruta de Maxis o Richtofen en este Easter Egg con dos caminos divergentes, cifrados y un desafío de puntería final.',
    image: 'https://i.ytimg.com/vi/cNXTGl2Al_8/maxresdefault.jpg',
    players: '4 Jugadores',
    difficulty: 'Muy Alta',
    steps: 8,
    color: '#ff0040',
  },
]

const features = [
  { icon: Swords, title: 'Guías Paso a Paso', description: 'Instrucciones detalladas y numeradas para completar cada Easter Egg.' },
  { icon: Crosshair, title: 'Tracker de Progreso', description: 'Marca los pasos completados y guarda tu avance automáticamente.' },
  { icon: Users, title: 'Consejos de Equipo', description: 'Tips estratégicos para coordinar a tu equipo de forma efectiva.' },
  { icon: Zap, title: 'Requisitos Claros', description: 'Todo lo que necesitas preparar antes de intentar el Easter Egg.' },
]

export default function HomeClient() {
  return (
    <div className="min-h-screen relative">
      <Particles />
      <FogEffect />
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: 'url(https://www.callofduty.com/content/dam/atvi/callofduty/cod-touchui/blackops7/zombies/maps/BO7-ZM-Ashes-The_Fog.webp)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-[#0a0a0a]/80 to-[#0a0a0a]" />
        </div>

        <div className="relative z-20 text-center px-4 max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <Skull className="w-10 h-10 text-[#39ff14] flicker" />
            </div>
            <h1 className="font-horror text-6xl sm:text-8xl md:text-9xl text-white tracking-wider mb-2">
              <span className="neon-green">ZOMBIES</span>
            </h1>
            <p className="font-metal text-2xl sm:text-3xl text-[#ff0040] tracking-widest mb-4 neon-red">
              EASTER EGGS
            </p>
            <p className="text-sm font-mono text-[#39ff14]/60 tracking-[0.3em] uppercase mb-8">
              Call of Duty: Black Ops II
            </p>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Guías completas y detalladas para completar los Easter Eggs de Origins y Buried.
              Sigue cada paso, marca tu progreso y domina los secretos del modo Zombies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/origins"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-[#39ff14] text-black font-bold hover:bg-[#2bcc10] transition-all hover:shadow-[0_0_30px_rgba(57,255,20,0.3)] pulse-glow"
              >
                <Map className="w-5 h-5" />
                Origins
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link
                href="/buried"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-[#8b0000] text-white font-bold hover:bg-[#a00000] transition-all hover:shadow-[0_0_30px_rgba(139,0,0,0.4)]"
              >
                <Map className="w-5 h-5" />
                Buried
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-[#39ff14]/40 flex items-start justify-center p-1">
            <div className="w-1.5 h-3 rounded-full bg-[#39ff14]/60" />
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="relative z-20 max-w-[1200px] mx-auto px-4 sm:px-6 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-horror text-3xl sm:text-4xl text-[#39ff14] tracking-wider mb-4">¿Qué encontrarás aquí?</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Todo lo que necesitas para completar los Easter Eggs más icónicos de Black Ops 2.</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#111] border border-[#1a1a1a] rounded-xl p-6 hover:border-[#39ff14]/20 hover:bg-[#111]/80 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#39ff14]/10 flex items-center justify-center mb-4 group-hover:bg-[#39ff14]/20 transition-colors">
                <feat.icon className="w-5 h-5 text-[#39ff14]" />
              </div>
              <h3 className="font-bold text-gray-200 mb-2">{feat?.title ?? ''}</h3>
              <p className="text-sm text-gray-500">{feat?.description ?? ''}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Map Cards */}
      <section className="relative z-20 max-w-[1200px] mx-auto px-4 sm:px-6 pb-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-horror text-3xl sm:text-4xl text-[#39ff14] tracking-wider mb-4">Selecciona un Mapa</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Elige el Easter Egg que quieres completar y sigue la guía paso a paso.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {maps.map((mapItem, i) => (
            <motion.div
              key={mapItem?.id ?? i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <Link href={`/${mapItem?.id ?? ''}`} className="block group">
                <div className="relative rounded-xl overflow-hidden border border-[#1a1a1a] hover:border-[#39ff14]/30 transition-all duration-500">
                  {/* Image */}
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={mapItem?.image ?? ''}
                      alt={`Mapa ${mapItem?.name ?? ''} - COD BO2 Zombies`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/60 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="text-xs font-mono tracking-widest uppercase mb-1 block" style={{ color: mapItem?.color ?? '#39ff14' }}>
                      Easter Egg: {mapItem?.easterEgg ?? ''}
                    </span>
                    <h3 className="font-horror text-4xl text-white tracking-wider mb-2 group-hover:text-[#39ff14] transition-colors">
                      {mapItem?.name ?? ''}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{mapItem?.description ?? ''}</p>
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Users className="w-3 h-3" /> {mapItem?.players ?? ''}
                      </span>
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Crosshair className="w-3 h-3" /> {mapItem?.difficulty ?? ''}
                      </span>
                      <span className="text-xs text-gray-500">{mapItem?.steps ?? 0} pasos</span>
                    </div>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-[#39ff14]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
