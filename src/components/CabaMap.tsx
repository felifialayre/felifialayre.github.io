import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { categories } from '../data/categories'
import { useLang } from '../i18n/lang'
import { go } from '../router'

/**
 * La red de proyectos, dibujada sobre el contorno REAL de la Ciudad de
 * Buenos Aires.
 *
 * Nada de esto está dibujado a mano. El contorno sale del límite
 * administrativo de CABA en OpenStreetMap (relación 3082668): 1950 vértices
 * proyectados con una equirectangular corregida por latitud y simplificados
 * con Douglas-Peucker y pasados por un filtro de espigas (Douglas-Peucker
 * conserva los extremos de la costa del Puerto y eso genera picos que no
 * existen en la silueta real). Quedan 29 vértices.
 *
 * Los recorridos son los del subte de verdad: cada quiebre es una estación
 * real (Plaza de Mayo, Primera Junta, Plaza Italia, Constitución...)
 * proyectada con la misma función, así que las vías caen exactamente donde
 * corresponde sobre el mapa.
 */
const VB = { x: -35, y: -35, w: 1058, h: 1180 }

const CABA = ([
  [0, 554], [12, 792], [356, 1110], [549, 840], [605, 818], [708, 842],
  [803, 808], [891, 732], [939, 623], [988, 595], [984, 570], [976, 554],
  [938, 465], [888, 423], [833, 439], [833, 393], [842, 353], [846, 329],
  [780, 286], [765, 259], [718, 265], [688, 250], [685, 239], [535, 156],
  [447, 60], [414, 48], [377, 0], [158, 142],
] as [number, number][])
  .map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x},${y}`)
  .join(' ') + ' Z'

type Node = { id: string; track: string; x: number; y: number }

/** Plaza de Mayo. */
const HUB = { x: 815, y: 506 }

const NODES: Node[] = [
  { id: 'distributed', x: 316, y: 646, track: 'M 815,506 L 707,512 L 572,554 L 461,575 L 386,619 L 316,646' },
  { id: 'systems',     x: 204, y: 302, track: 'M 821,471 L 768,479 L 642,479 L 491,385 L 397,372 L 297,335 L 204,302' },
  { id: 'networks',    x: 764, y: 625, track: 'M 800,408 L 775,481 L 768,565 L 764,625' },
  { id: 'web',         x: 354, y: 115, track: 'M 807,502 L 764,477 L 682,451 L 564,336 L 492,296 L 354,115' },
  { id: 'data',        x: 354, y: 735, track: 'M 802,510 L 773,568 L 665,597 L 586,622 L 492,649 L 405,710 L 354,735' },
  { id: 'games',       x: 646, y: 681, track: 'M 712,351 L 690,380 L 631,424 L 619,458 L 638,510 L 656,554 L 670,652 L 646,681' },
]

/**
 * Secuencia del recorrido automático: cada línea y, entre medio, un respiro
 * sin nada resaltado. Así se nota que las líneas responden al mouse sin que
 * el mapa quede parpadeando todo el tiempo.
 */
const DEMO: (string | null)[] = NODES.flatMap((node) => [node.id, null])
/** Las transiciones duran casi un segundo: el resaltado entra y sale, no salta. */
const EASE = 'cubic-bezier(0.4, 0, 0.2, 1)'
const DEMO_STEP = 2200

export function CabaMap() {
  const { pick } = useLang()
  const [userHover, setUserHover] = useState<string | null>(null)
  const [demoHover, setDemoHover] = useState<string | null>(null)
  const resumeTimer = useRef<number | undefined>(undefined)
  const [demoOn, setDemoOn] = useState(true)

  // el recorrido solo corre si nadie está usando el mouse sobre el mapa
  useEffect(() => {
    if (!demoOn) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let step = 0
    const id = window.setInterval(() => {
      step = (step + 1) % DEMO.length
      setDemoHover(DEMO[step])
    }, DEMO_STEP)
    return () => window.clearInterval(id)
  }, [demoOn])

  useEffect(() => () => window.clearTimeout(resumeTimer.current), [])

  const enter = (id: string) => {
    window.clearTimeout(resumeTimer.current)
    setDemoOn(false)
    setDemoHover(null)
    setUserHover(id)
  }

  const leave = () => {
    setUserHover(null)
    // un respiro antes de retomar el recorrido, para no pelear con el mouse
    resumeTimer.current = window.setTimeout(() => setDemoOn(true), 2500)
  }

  /** Lo que se ve resaltado: manda el mouse; si no hay, el recorrido automático. */
  const hover = userHover ?? demoHover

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
            <g key={node.id} style={{ opacity: dim ? 0.28 : 1, transition: `opacity .85s ${EASE}` }}>
              <motion.path
                d={node.track}
                fill="none"
                stroke={cat.hex}
                strokeWidth={hover === node.id ? 26 : 20}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={0.15}
                style={{ transition: `stroke-width .85s ${EASE}` }}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
              />
              <motion.path
                d={node.track}
                fill="none"
                stroke={cat.hex}
                strokeWidth={hover === node.id ? 13 : 9}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ transition: `stroke-width .85s ${EASE}` }}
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
            onMouseEnter={() => enter(node.id)}
            onMouseLeave={leave}
            onFocus={() => enter(node.id)}
            onBlur={leave}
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
              transition: `box-shadow .85s ${EASE}`,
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
