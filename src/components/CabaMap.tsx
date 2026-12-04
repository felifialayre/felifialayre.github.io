import { motion } from 'framer-motion'
import { useState } from 'react'
import { categories } from '../data/categories'
import { useLang } from '../i18n/lang'
import { go } from '../router'

/**
 * La red, dibujada sobre el contorno de la Ciudad de Buenos Aires.
 *
 * Los vértices salen de proyectar coordenadas reales (lat/lon) a la grilla
 * del SVG: el río y la Costanera al este, el Riachuelo serpenteando al sur
 * y la General Paz como arco al oeste. El hub está en Plaza de Mayo, así
 * que los ramales se abren hacia el oeste igual que el subte real.
 */
const VB = { x: 55, y: 25, w: 950, h: 965 }

/**
 * Contorno de CABA, vértice por vértice: la punta de Núñez arriba, la costa
 * del Río de la Plata bajando al sudeste con el saliente de Puerto Madero y
 * la Reserva, el Riachuelo serpenteando al oeste hasta la punta de Villa
 * Riachuelo, y la General Paz subiendo en diagonal de vuelta al norte.
 */
const CABA = [
  // costa del Río de la Plata, de la punta de Núñez hacia el sudeste
  [392, 66], [430, 92], [480, 132], [540, 180], [600, 228], [660, 272],
  [720, 316], [772, 362], [818, 408], [856, 442],
  // Puerto Nuevo, Puerto Madero y la Reserva Ecológica
  [900, 462], [944, 480], [956, 520], [948, 556], [920, 592], [888, 626],
  // La Boca
  [856, 652], [820, 676],
  // el Riachuelo, con sus meandros, hacia el sudoeste
  [784, 668], [748, 684], [712, 668], [676, 700], [640, 716], [604, 712],
  [568, 740], [528, 760], [492, 784], [456, 812], [420, 844], [386, 880],
  [356, 920], [344, 948],
  // Avenida General Paz, subiendo desde Villa Riachuelo
  [310, 906], [272, 856], [236, 804], [204, 748], [176, 690], [150, 628],
  [128, 566], [112, 520], [122, 468], [146, 414], [176, 360], [210, 308],
  [248, 258], [288, 210], [328, 162], [362, 112],
]
  .map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x},${y}`)
  .join(' ') + ' Z'

type Node = { id: string; track: string; x: number; y: number }

/** El hub es Plaza de Mayo; las cabeceras, donde están de verdad. */
const HUB = { x: 890, y: 504 }

const NODES: Node[] = [
  { id: 'web',         x: 440, y: 118, track: 'M 890,490 H 740 L 680,430 V 320 L 600,240 H 490 L 440,190 V 118' },
  { id: 'systems',     x: 439, y: 378, track: 'M 890,498 H 800 L 740,438 H 560 L 500,378 H 439' },
  { id: 'distributed', x: 507, y: 552, track: 'M 890,512 H 800 L 760,552 H 507' },
  { id: 'data',        x: 462, y: 650, track: 'M 890,530 H 830 L 770,590 H 650 L 590,650 H 462' },
  { id: 'games',       x: 705, y: 655, track: 'M 890,545 H 745 L 705,585 V 655' },
  { id: 'networks',    x: 850, y: 600, track: 'M 890,520 V 600 H 850' },
]

export function CabaMap() {
  const { pick } = useLang()
  const [hover, setHover] = useState<string | null>(null)

  return (
    <div className="relative w-full" style={{ aspectRatio: `${VB.w} / ${VB.h}` }}>
      <svg
        viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <pattern id="river" width="10" height="10" patternUnits="userSpaceOnUse">
            <rect width="10" height="10" fill="var(--color-water)" opacity="0.45" />
            <rect width="5" height="5" fill="var(--color-water)" opacity="0.75" />
            <rect x="5" y="5" width="5" height="5" fill="var(--color-water)" opacity="0.75" />
          </pattern>
        </defs>

        {/* el río y el conurbano, por fuera del contorno */}
        <path
          d={`M ${VB.x},${VB.y} h ${VB.w} v ${VB.h} h ${-VB.w} Z ${CABA}`}
          fill="url(#river)"
          fillRule="evenodd"
        />

        {/* la ciudad */}
        <motion.path
          d={CABA}
          fill="var(--color-city)"
          fillOpacity={1}
          stroke="var(--color-rail)"
          strokeWidth={4}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        />

        {/* ramales */}
        {NODES.map((node, i) => {
          const cat = categories.find((c) => c.id === node.id)!
          const dim = hover !== null && hover !== node.id
          return (
            <g key={node.id} style={{ opacity: dim ? 0.28 : 1, transition: 'opacity .25s' }}>
              <motion.path
                d={node.track}
                fill="none"
                stroke={cat.hex}
                strokeWidth={hover === node.id ? 26 : 20}
                strokeLinecap="square"
                strokeLinejoin="miter"
                opacity={0.15}
                style={{ transition: 'stroke-width .25s' }}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
              />
              <motion.path
                d={node.track}
                fill="none"
                stroke={cat.hex}
                strokeWidth={hover === node.id ? 13 : 9}
                strokeLinecap="square"
                strokeLinejoin="miter"
                style={{ transition: 'stroke-width .25s' }}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.3 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              />
            </g>
          )
        })}

        {/* la combinación: Plaza de Mayo */}
        <motion.g
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 16, delay: 0.2 }}
          style={{ transformOrigin: `${HUB.x}px ${HUB.y}px` }}
        >
          <rect x={HUB.x - 28} y={HUB.y - 28} width={56} height={56} fill="var(--color-sky-bot)" className="pixelated" />
          <rect x={HUB.x - 20} y={HUB.y - 20} width={40} height={40} fill="var(--color-safety)" className="pixelated" />
          <rect x={HUB.x - 10} y={HUB.y - 10} width={20} height={20} fill="var(--color-sky-bot)" className="pixelated" />
        </motion.g>
      </svg>

      {/* pastillas */}
      {NODES.map((node, i) => {
        const cat = categories.find((c) => c.id === node.id)!
        return (
          <motion.button
            key={node.id}
            onClick={() => go.line(node.id)}
            onMouseEnter={() => setHover(node.id)}
            onMouseLeave={() => setHover(null)}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 + i * 0.08, type: 'spring', stiffness: 280, damping: 18 }}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.96 }}
            className="group absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 border-2 bg-platform py-1 pl-1 pr-2.5"
            style={{
              left: `${((node.x - VB.x) / VB.w) * 100}%`,
              top: `${((node.y - VB.y) / VB.h) * 100}%`,
              borderColor: cat.hex,
              boxShadow: hover === node.id ? `0 0 0 4px ${cat.hex}33` : 'none',
              transition: 'box-shadow .25s',
            }}
          >
            <span
              className="font-pixel grid h-7 w-7 shrink-0 place-items-center text-sm font-bold text-platform"
              style={{ backgroundColor: cat.hex }}
            >
              {cat.line}
            </span>
            <span className="font-display whitespace-nowrap text-sm font-semibold sm:text-base">
              {pick(cat.short)}
            </span>
            <span
              className="text-xs transition-transform group-hover:translate-x-0.5"
              style={{ color: cat.hex }}
              aria-hidden
            >
              ▸
            </span>
          </motion.button>
        )
      })}
    </div>
  )
}
