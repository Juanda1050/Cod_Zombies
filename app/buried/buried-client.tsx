'use client'

import { useState } from 'react'
import Navbar from '../components/navbar'
import MapHero from '../components/map-hero'
import StepTracker from '../components/step-tracker'
import TipCard from '../components/tip-card'
import RewardCard from '../components/reward-card'
import RequirementsTable from '../components/requirements-table'
import Footer from '../components/footer'
import Particles from '../components/particles'
import { motion } from 'framer-motion'
import { Skull, Crown, Zap } from 'lucide-react'

const generalRequirements = [
  { item: '4 Jugadores', description: 'La versión estándar de Buried requiere exactamente cuatro jugadores' },
  { item: 'Dificultad Original', description: 'El Easter Egg no funciona en otras dificultades' },
  { item: 'Elegir ruta ANTES', description: 'Decidir entre Maxis (horca) o Richtofen (guillotina) antes de colocar piezas' },
  { item: 'Comunicación por voz', description: 'Esencial para el desafío de puntería final sincronizado' },
]

const maxisSteps = [
  {
    number: 1,
    title: 'Liberar a Arthur/Leroy',
    description: 'Liberar a Arthur de la celda usando la llave y darle Booze para que retire obstáculos.',
    details: [
      'Arthur es el personaje grande amigable del mapa',
      'Usa Booze (alcohol) para dirigirlo',
      'Puede remover escombros y abrir caminos',
    ],
  },
  {
    number: 2,
    title: 'Construir la Horca',
    description: 'Reunir bombilla, antena, bobina de cable y batería. Construir la horca cerca del Courthouse.',
    details: [
      'Buscar las 4 piezas por el mapa',
      'La horca se construye cerca del Courthouse',
      '⚠️ No construir la guillotina si eliges esta ruta',
    ],
    image: 'https://i.ytimg.com/vi/o-1-ayQYJPY/hq720.jpg',
    imageAlt: 'Ruta de Maxis en Buried',
  },
  {
    number: 3,
    title: 'Destruir los 4 Orbes',
    description: 'Construir Turbine y Subsurface Resonator con piezas de la General Store. Alimentar el resonador con la turbina y destruir cuatro orbes.',
    details: [
      'Orbe 1: Minas',
      'Orbe 2: Exterior del Saloon',
      'Orbe 3: Entre Courthouse e iglesia',
      'Orbe 4: Parte posterior de la mansión',
    ],
    image: 'https://images.saymedia-content.com/.image/t_share/MTc0MjcwNDIyMTY0OTczMDUy/the-crystal-balls-in-buried-easter-egg-step-call-of-duty-black-ops-2-zombies.jpg',
    imageAlt: 'Orbes de cristal en Buried',
  },
  {
    number: 4,
    title: 'Cargar la Linterna',
    description: 'Derribar la linterna púrpura con una granada cocinada. Recogerla, dar caramelos a Arthur y hacer que mate 10 zombis.',
    details: [
      'Usar una granada cocinada para derribar la linterna',
      'Dar caramelos a Arthur para dirigirlo',
      'Arthur debe matar 10 zombis para cargar la linterna',
    ],
  },
  {
    number: 5,
    title: 'Colocar la Linterna',
    description: 'Colocar la linterna cargada sobre su contorno en el tejado del Gunsmith.',
  },
  {
    number: 6,
    title: 'Resolver Cifrado y Transportar Wisp',
    description: 'Resolver los símbolos mediante el cifrado Rosacruz e identificar tres señales de las minas. Golpearlas con Bowie Knife o Galvaknuckles.',
    details: [
      'Generar el wisp golpeando las señales correctas',
      'Mantener el wisp cargado haciéndolo pasar por zombis',
      'Conducir el wisp hasta la horca',
      'Usar Time Bomb para repetir el proceso dos veces',
    ],
    image: 'https://oyster.ignimgs.com/mediawiki/apis.ign.com/call-of-duty-2012/2/24/Buried_cypher.png',
    imageAlt: 'Cifrado Rosacruz de Buried',
  },
  {
    number: 7,
    title: 'Secuencia de Campanas',
    description: 'En la Ghost Mansion, observar la secuencia luminosa del panel. Coordinar a los jugadores para tocar las campanas correspondientes.',
    details: [
      'Campanas ubicadas en: Candy Store, Courthouse y Barn',
      'Se deben tocar 9 campanas en secuencia',
      'Cada jugador debe memorizar su parte de la secuencia',
    ],
  },
  {
    number: 8,
    title: 'Make a Wish — Desafío Final',
    description: 'Interactuar con la fuente para "Make a Wish". Disparar simultáneamente a los objetivos en cuatro zonas.',
    details: [
      'Zona 1: Mansion',
      'Zona 2: Jailhouse',
      'Zona 3: Saloon',
      'Zona 4: General/Candy Store',
      '⚠️ Los 4 tiradores deben completar sus áreas a la vez',
    ],
    image: 'https://i.ytimg.com/vi/43V9P1qPhpw/maxresdefault.jpg',
    imageAlt: 'Desafío Sharpshooter de Buried',
  },
]

const richtofenSteps = [
  {
    number: 1,
    title: 'Construir la Guillotina',
    description: 'Reunir Crystal Shard, antena, bobina de cable y plato. Construir la guillotina cerca del Saloon.',
    details: [
      '⚠️ No construir la horca si eliges esta ruta',
      'La guillotina se construye cerca del Saloon',
    ],
    image: 'https://i.ytimg.com/vi/7AjAPpYf_ek/maxresdefault.jpg',
    imageAlt: 'Ruta de Richtofen en Buried',
  },
  {
    number: 2,
    title: 'Cargar los 4 Orbes con Paralyzer',
    description: 'Disparar con el Paralyzer a los cuatro orbes rojos hasta que se vuelvan blancos y emitan un sonido.',
    details: [
      'Orbe 1: Minas',
      'Orbe 2: Saloon/Candy Store',
      'Orbe 3: Iglesia',
      'Orbe 4: Entrada del laberinto',
      'Necesitas el Paralyzer — arma de la Mystery Box',
    ],
  },
  {
    number: 3,
    title: 'Cargar la Linterna con Fantasmas',
    description: 'Derribar la linterna con una granada cocinada. Recogerla y cargarla matando 10 fantasmas dentro de la Ghost Mansion.',
    details: [
      'Los fantasmas aparecen dentro de la Ghost Mansion',
      'Necesitas matar exactamente 10 fantasmas',
    ],
  },
  {
    number: 4,
    title: 'Cifrado y Señales',
    description: 'Colocar la linterna en el contorno del tejado del Gunsmith. Resolver el cifrado Rosacruz y golpear las tres señales correctas.',
    image: 'https://oyster.ignimgs.com/mediawiki/apis.ign.com/call-of-duty-2012/2/24/Buried_cypher.png',
    imageAlt: 'Cifrado Rosacruz',
  },
  {
    number: 5,
    title: 'Perseguir el Wisp con Vulture Aid',
    description: 'Con Vulture Aid equipado, ver y perseguir el wisp tocándolo mientras se teletransporta hasta llegar a la guillotina.',
    details: [
      'Vulture Aid es OBLIGATORIO para ver el wisp',
      'El wisp se teletransporta — hay que seguirlo',
      'Matar 5 zombis cerca de la guillotina para cargarlo',
    ],
  },
  {
    number: 6,
    title: 'Round Infinity',
    description: 'Colocar una Time Bomb en la guillotina y activarla para entrar en Round Infinity. Buscar entre los cuatro cadáveres de Victis el interruptor y montarlo en la guillotina.',
    details: [
      'Necesitas la Time Bomb — arma de la Mystery Box',
      'Examinar los 4 cadáveres de Victis',
      'Encontrar el interruptor correcto',
    ],
  },
  {
    number: 7,
    title: 'Interruptores del Laberinto',
    description: 'Accionar en el laberinto los cuatro interruptores: rojo, verde, azul y amarillo. Probar secuencias hasta que las chispas indiquen posiciones correctas.',
    details: [
      'Los interruptores están en el laberinto del mapa',
      'La secuencia es aleatoria — prueba y error',
      'Las chispas confirman posiciones correctas',
    ],
  },
  {
    number: 8,
    title: 'Make a Wish — Desafío Final',
    description: 'Activar "Make a Wish" en la fuente y completar simultáneamente las cuatro zonas de tiro.',
    details: [
      'Zona 1: Mansion',
      'Zona 2: Jail/Sheriff\'s',
      'Zona 3: Saloon',
      'Zona 4: Candy Store',
      '⚠️ Los 4 tiradores deben completar sus áreas a la vez',
    ],
    image: 'https://i.ytimg.com/vi/43V9P1qPhpw/maxresdefault.jpg',
    imageAlt: 'Desafío Sharpshooter de Buried',
  },
]

const maxisTips = [
  'Asegúrate de tener la Turbine y el Subsurface Resonator antes de buscar los orbes.',
  'Los caramelos dirigen a Arthur — ten varios a mano.',
  'Usa Time Bomb estratégicamente para repetir el transporte del wisp.',
  'Memoriza la secuencia de campanas antes de intentarla — graba un video si es posible.',
  'Asigna zonas de tiro ANTES de activar "Make a Wish".',
]

const richtofenTips = [
  'El Paralyzer es ESENCIAL — no empieces sin él. Es arma de la Mystery Box.',
  'Consigue Vulture Aid lo antes posible — sin ella no puedes ver el wisp.',
  'La Time Bomb es necesaria para Round Infinity — resérvala.',
  'En el laberinto, marca mentalmente las posiciones correctas de los interruptores.',
  'Coordina las zonas de tiro con tu equipo antes del desafío final.',
]

const warnings = [
  'Se necesitan EXACTAMENTE 4 jugadores en configuración estándar.',
  'La dificultad DEBE ser Original — otras dificultades no funcionan.',
  'No mezclar instrucciones de Maxis y Richtofen — construir el dispositivo equivocado invalida la estrategia.',
  'El equipo debe acordar la ruta ANTES de colocar piezas.',
]

const maxisRewards = [
  'Logro/Trofeo "Mined Games"',
  'Siete ventajas disponibles en Moon (según las fuentes)',
  'Brillo naranja en el icono del mapa',
  'Final señalado como canónico',
]

const richtofenRewards = [
  'Logro/Trofeo "Mined Games"',
  'Brillo azul en el icono del mapa',
  'Experiencia única con Round Infinity',
]

export default function BuriedClient() {
  const [activeRoute, setActiveRoute] = useState<'maxis' | 'richtofen'>('maxis')

  return (
    <div className="min-h-screen relative">
      <Particles />
      <Navbar />

      <MapHero
        title="Buried"
        subtitle="Easter Egg: Mined Games (Resolution 1295)"
        description="Elige entre la ruta de Maxis o Richtofen en este Easter Egg con dos caminos divergentes. Resuelve cifrados, transporta el wisp y completa el desafío de puntería final."
        backgroundImage="https://i.ytimg.com/vi/cNXTGl2Al_8/maxresdefault.jpg"
        players="4 Jugadores obligatorios"
        difficulty="Dificultad Original requerida"
        duration="3-5 horas estimadas"
      />

      <div className="relative z-20 max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        {/* General Requirements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <RequirementsTable title="Requisitos Generales" requirements={generalRequirements} />
        </motion.div>

        {/* Warnings */}
        <div className="mb-12">
          <TipCard tips={warnings} variant="warning" title="Advertencias Críticas" />
        </div>

        {/* Route decision */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="font-horror text-3xl text-[#39ff14] tracking-wider mb-6">Elige tu Ruta</h2>
          <p className="text-gray-500 mb-6">Buried ofrece dos rutas excluyentes. Selecciona una para ver los pasos correspondientes.</p>

          {/* Route selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <button
              onClick={() => setActiveRoute('maxis')}
              className={`p-6 rounded-xl border-2 transition-all duration-300 text-left group ${
                activeRoute === 'maxis'
                  ? 'border-orange-500 bg-orange-500/10 shadow-[0_0_30px_rgba(249,115,22,0.15)]'
                  : 'border-[#1a1a1a] bg-[#111] hover:border-orange-500/30'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <Crown className={`w-6 h-6 ${activeRoute === 'maxis' ? 'text-orange-400' : 'text-gray-600'}`} />
                <h3 className={`font-horror text-2xl tracking-wider ${activeRoute === 'maxis' ? 'text-orange-400' : 'text-gray-400'}`}>
                  Ruta Maxis
                </h3>
              </div>
              <p className="text-sm text-gray-500">Horca, Arthur, campanas y control de zombis. Final señalado como canónico.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 rounded bg-orange-500/10 text-orange-400">Horca</span>
                <span className="text-xs px-2 py-1 rounded bg-orange-500/10 text-orange-400">Subsurface Resonator</span>
                <span className="text-xs px-2 py-1 rounded bg-orange-500/10 text-orange-400">Arthur</span>
              </div>
            </button>

            <button
              onClick={() => setActiveRoute('richtofen')}
              className={`p-6 rounded-xl border-2 transition-all duration-300 text-left group ${
                activeRoute === 'richtofen'
                  ? 'border-blue-500 bg-blue-500/10 shadow-[0_0_30px_rgba(59,130,246,0.15)]'
                  : 'border-[#1a1a1a] bg-[#111] hover:border-blue-500/30'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <Skull className={`w-6 h-6 ${activeRoute === 'richtofen' ? 'text-blue-400' : 'text-gray-600'}`} />
                <h3 className={`font-horror text-2xl tracking-wider ${activeRoute === 'richtofen' ? 'text-blue-400' : 'text-gray-400'}`}>
                  Ruta Richtofen
                </h3>
              </div>
              <p className="text-sm text-gray-500">Guillotina, Paralyzer, Vulture Aid, Round Infinity y el laberinto.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 rounded bg-blue-500/10 text-blue-400">Guillotina</span>
                <span className="text-xs px-2 py-1 rounded bg-blue-500/10 text-blue-400">Paralyzer</span>
                <span className="text-xs px-2 py-1 rounded bg-blue-500/10 text-blue-400">Vulture Aid</span>
              </div>
            </button>
          </div>

          {/* Decision helper */}
          <div className="bg-[#111] rounded-xl p-6 border border-[#1a1a1a] mb-8">
            <h3 className="font-bold text-gray-200 mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#39ff14]" />
              ¿Qué ruta elegir?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-orange-400 font-medium mb-2">Elige Maxis si...</p>
                <ul className="space-y-1 text-gray-500">
                  <li>• Prefieres control de zombis y uso de Arthur</li>
                  <li>• Buscas el cierre señalado como canónico</li>
                  <li>• Tu equipo es bueno con campanas y secuencias</li>
                </ul>
              </div>
              <div>
                <p className="text-blue-400 font-medium mb-2">Elige Richtofen si...</p>
                <ul className="space-y-1 text-gray-500">
                  <li>• Ya dispones de Paralyzer, Vulture Aid y Time Bomb</li>
                  <li>• Quieres experimentar Round Infinity</li>
                  <li>• Te gustan los rompecabezas del laberinto</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Route-specific requirements */}
        {activeRoute === 'maxis' && (
          <motion.div
            key="maxis-req"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <RequirementsTable
              title="Requisitos — Ruta Maxis"
              requirements={[
                { item: 'Horca', description: 'Construida con bombilla, antena, bobina y batería' },
                { item: 'Turbine', description: 'Construible con piezas de la General Store' },
                { item: 'Subsurface Resonator', description: 'Construible con piezas de la General Store' },
                { item: 'Arthur/Leroy', description: 'Liberado de su celda y dirigido con Booze y caramelos' },
                { item: 'Time Bomb', description: 'Para repetir el transporte del wisp' },
              ]}
            />
          </motion.div>
        )}
        {activeRoute === 'richtofen' && (
          <motion.div
            key="richtofen-req"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <RequirementsTable
              title="Requisitos — Ruta Richtofen"
              requirements={[
                { item: 'Guillotina', description: 'Construida con Crystal Shard, antena, bobina y plato' },
                { item: 'Paralyzer', description: 'Arma de la Mystery Box — esencial para cargar los orbes' },
                { item: 'Vulture Aid', description: 'Perk necesario para ver el wisp' },
                { item: 'Time Bomb', description: 'Arma de la Mystery Box — para Round Infinity' },
                { item: 'Bowie Knife / Galvaknuckles', description: 'Para golpear las señales del cifrado' },
              ]}
            />
          </motion.div>
        )}

        {/* Steps */}
        <div className="mb-12">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-horror text-3xl tracking-wider mb-2"
            style={{ color: activeRoute === 'maxis' ? '#f97316' : '#3b82f6' }}
          >
            {activeRoute === 'maxis' ? 'Pasos — Ruta Maxis' : 'Pasos — Ruta Richtofen'}
          </motion.h2>
          <p className="text-gray-500 mb-6">Haz clic en cada paso para marcarlo como completado.</p>

          {activeRoute === 'maxis' ? (
            <StepTracker steps={maxisSteps} mapId="buried" routeId="maxis" />
          ) : (
            <StepTracker steps={richtofenSteps} mapId="buried" routeId="richtofen" />
          )}
        </div>

        {/* Rewards */}
        <div className="mb-12">
          <RewardCard
            title={activeRoute === 'maxis' ? 'Recompensas — Maxis' : 'Recompensas — Richtofen'}
            rewards={activeRoute === 'maxis' ? maxisRewards : richtofenRewards}
          />
        </div>

        {/* Tips */}
        <div className="mb-12">
          <TipCard
            tips={activeRoute === 'maxis' ? maxisTips : richtofenTips}
            variant="tips"
            title={`Consejos — Ruta ${activeRoute === 'maxis' ? 'Maxis' : 'Richtofen'}`}
          />
        </div>

        {/* Super Easter Egg note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-xl p-6 border border-purple-500/30 bg-purple-500/5"
        >
          <h3 className="font-bold text-lg text-purple-400 mb-3">🎮 Super Easter Egg</h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            El Super Easter Egg solo es relevante tras completar <strong className="text-purple-300">TranZit, Die Rise y Buried</strong> para el mismo bando.
            Para Maxis: control del Aether y aparición de Richtofen como zombi.
            Para Richtofen: posesión de Samuel, Fire Sale permanente y capacidad de llevar cuatro armas con Mule Kick.
            Verifica que todo tu grupo mantiene una progresión coherente con el mismo bando.
          </p>
        </motion.div>
      </div>

      <Footer />
    </div>
  )
}
