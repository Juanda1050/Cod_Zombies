'use client'

import Navbar from '../components/navbar'
import MapHero from '../components/map-hero'
import StepTracker from '../components/step-tracker'
import TipCard from '../components/tip-card'
import RewardCard from '../components/reward-card'
import RequirementsTable from '../components/requirements-table'
import Footer from '../components/footer'
import Particles from '../components/particles'
import { motion } from 'framer-motion'

const requirements = [
  { item: 'Dificultad', description: 'Debe ser distinta de Fácil en Black Ops II' },
  { item: '4 Bastones Elementales', description: 'Fuego, Hielo, Rayo y Viento — construidos y mejorados a sus versiones definitivas' },
  { item: 'Generadores 115', description: 'Todos activados al menos una vez tras construir los bastones' },
  { item: 'Gramófono', description: 'Necesario para acceder a los niveles inferiores del Excavation Site' },
  { item: 'Maxis Drone', description: 'Dron esencial que se usa en múltiples pasos del Easter Egg' },
  { item: 'G-Strike', description: 'Granada especial necesaria para el paso "Rain Fire"' },
  { item: 'One Inch Punch', description: 'Obtenido al llenar las Soul Boxes — base para los Iron Fists' },
]

const steps = [
  {
    number: 1,
    title: 'Secure the Keys',
    description: 'Construir y mejorar los Bastones de Fuego, Hielo, Rayo y Viento hasta sus versiones definitivas.',
    details: [
      'Bastón de Fuego: Kagutsuchi\'s Blood',
      'Bastón de Hielo: Ull\'s Arrow',
      'Bastón de Rayo: Kimat\'s Bite',
      'Bastón de Viento: Boreas\' Fury',
    ],
    image: 'https://i.ytimg.com/vi/HzwxtY0Vr0w/maxresdefault.jpg',
    imageAlt: 'Los cuatro bastones elementales de Origins',
  },
  {
    number: 2,
    title: 'Ascend from Darkness',
    description: 'Colocar cada bastón en el pedestal correcto dentro de su robot o zona correspondiente.',
    details: [
      'Ull\'s Arrow (Hielo) → Freya, junto a la iglesia',
      'Boreas\' Fury (Viento) → Odin, en el centro del mapa',
      'Kimat\'s Bite (Rayo) → Thor, cerca de los generadores 2 y 3',
      'Kagutsuchi\'s Blood (Fuego) → Pedestal inferior del Excavation Site',
      'Esperar la confirmación de Samantha y recuperar los bastones',
    ],
    image: 'https://i.ytimg.com/vi/XhA33l8OMxY/hq720.jpg',
    imageAlt: 'Colocación de bastones en los robots de Origins',
  },
  {
    number: 3,
    title: 'Rain Fire',
    description: 'Cuando los tres robots recorran el mapa, un jugador entra en uno y pulsa el botón rojo. Otro lanza inmediatamente un G-Strike sobre el sello de hormigón fuera de límites.',
    details: [
      'El sello está detrás del generador 5',
      'El impacto de artillería debe romper el sello',
      'Requiere coordinación precisa entre jugadores',
      'En solitario, este es el paso más difícil',
    ],
    image: 'https://i.ytimg.com/vi/YdeSTxGt3i0/maxresdefault.jpg',
    imageAlt: 'Robots gigantes de Origins',
  },
  {
    number: 4,
    title: 'Unleash the Horde',
    description: 'Desplegar el Maxis Drone junto al sello roto y derrotar a los 10 Panzer Soldats que aparecen.',
    details: [
      'Los Panzer Soldats son extremadamente peligrosos',
      'Recomendable tener armas Pack-a-Punched',
      'Usar trampas y el terreno a tu favor',
    ],
  },
  {
    number: 5,
    title: 'Skewer the Winged Beast',
    description: 'Bajo los efectos de Zombie Blood, localizar y derribar el avión rojo brillante. Obtener de nuevo Zombie Blood, buscar al piloto zombi invisible y matarlo para recuperar el Maxis Drone mejorado.',
    details: [
      'El avión rojo solo es visible con Zombie Blood activo',
      'El piloto zombi invisible está alrededor del Excavation Site',
      'Al matarlo se obtiene el Maxis Drone mejorado',
    ],
  },
  {
    number: 6,
    title: 'Wield a Fist of Iron',
    description: 'Llenar las cuatro Soul Boxes y recoger el One Inch Punch. Cada jugador debe golpear o matar 20 Crusader Zombies dentro del Excavation Site hasta que caiga la tablilla.',
    details: [
      'Recoger la tablilla concede los Iron Fists',
      'Los 20 Crusader Zombies deben matarse dentro del Excavation Site',
      'Todos los jugadores deben completar esta tarea individualmente',
      'No avanzar hasta que todos tengan Iron Fists',
    ],
  },
  {
    number: 7,
    title: 'Raise Hell',
    description: 'Colocar los cuatro Bastones definitivos en los pedestales del Crazy Place y matar 100 Templar Zombies para alimentar el portal del techo.',
    details: [
      'Aquí se desbloquea el logro Little Lost Girl',
      'Dejan de caer rocas en el Crazy Place',
      'Si quieres seguir jugando, puedes detenerte aquí con el logro',
    ],
    image: 'https://i.ytimg.com/vi/hd_EUHXBT_U/maxresdefault.jpg',
    imageAlt: 'El Crazy Place de Origins',
  },
  {
    number: 8,
    title: 'Freedom',
    description: 'Introducir el Maxis Drone en el portal e interactuar con la roca azul central para acceder al teletransportador. Esto activa la cinemática final y termina la partida.',
    details: [
      '⚠️ Punto de no retorno: activa el final de la partida',
      'Se reproduce la cinemática de liberación de Samantha',
      'La partida termina tras la cinemática',
    ],
    image: 'https://i.ytimg.com/vi/8jY5BJjvBoY/hq720.jpg',
    imageAlt: 'Cinemática final de Origins',
  },
]

const tips = [
  'Completa las Soul Boxes y consigue el One Inch Punch antes de la ronda 16, ya que pierde efectividad en rondas superiores.',
  'Conserva zombis al final de cada ronda para manipular objetos y rompecabezas sin presión.',
  'En "Rain Fire", la coordinación del botón rojo y el G-Strike es crítica — practica la sincronización.',
  'Los 10 Panzer Soldats en "Unleash the Horde" son el mayor desafío de combate. Lleva armas mejoradas.',
  'Asigna un especialista en armas, un responsable del último zombi y un coordinador de secuencias.',
  'Confirma que TODOS los jugadores tienen Iron Fists antes de avanzar a "Raise Hell".',
]

const warnings = [
  'El Easter Egg NO funciona en dificultad Fácil en Black Ops II.',
  '"Freedom" (paso 8) es el punto de no retorno — la partida termina tras la cinemática.',
  'Jugar en solitario es posible pero "Rain Fire" requiere sincronización extremadamente precisa.',
]

const rewards = [
  'Logro/Trofeo "Little Lost Girl"',
  'Crazy Place abierto y sin caída de rocas durante "Raise Hell"',
  'Maxis Drone mejorado durante la misión',
  'Cinemática final: liberación de Samantha',
]

export default function OriginsClient() {
  return (
    <div className="min-h-screen relative">
      <Particles />
      <Navbar />

      <MapHero
        title="Origins"
        subtitle="Easter Egg: Little Lost Girl"
        description="Construye y mejora los cuatro Bastones Elementales, coordina los robots gigantes, recupera el Maxis Drone y supera desafíos de combate épicos para liberar a Samantha."
        backgroundImage="https://i.ytimg.com/vi/GRnMHqryLzw/maxresdefault.jpg"
        players="Solo / Equipo recomendado"
        difficulty="No funciona en Fácil"
        duration="2-4 horas estimadas"
      />

      <div className="relative z-20 max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        {/* Requirements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <RequirementsTable title="Requisitos Previos" requirements={requirements} />
        </motion.div>

        {/* Warnings */}
        <div className="mb-12">
          <TipCard tips={warnings} variant="warning" title="Advertencias Importantes" />
        </div>

        {/* Steps */}
        <div className="mb-12">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-horror text-3xl text-[#39ff14] tracking-wider mb-6"
          >
            Pasos del Easter Egg
          </motion.h2>
          <p className="text-gray-500 mb-6">Haz clic en cada paso para marcarlo como completado. Tu progreso se guarda automáticamente.</p>
          <StepTracker steps={steps} mapId="origins" />
        </div>

        {/* Rewards */}
        <div className="mb-12">
          <RewardCard title="Recompensas" rewards={rewards} />
        </div>

        {/* Tips */}
        <div className="mb-12">
          <TipCard tips={tips} variant="tips" title="Consejos y Estrategia" />
        </div>
      </div>

      <Footer />
    </div>
  )
}
