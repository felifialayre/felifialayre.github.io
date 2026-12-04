import { motion } from 'framer-motion'
import { categories } from '../data/categories'
import type { CategoryId } from '../data/types'
import { useLang } from '../i18n/lang'

/**
 * Mapa de red del hero: el nombre es una estación de combinación
 * y cada ramal sale hacia una categoría de proyectos.
 */
type Branch = { id: CategoryId; d: string; end: [number, number]; bend?: [number, number]; side: 'l' | 'r' }

const BRANCHES: Branch[] = [
  { id: 'distributed', side: 'l', d: 'M 370,220 H 320 L 260,150 H 170', bend: [320, 220], end: [170, 150] },
  { id: 'networks',    side: 'l', d: 'M 370,220 H 170',                  end: [170, 220] },
  { id: 'data',        side: 'l', d: 'M 370,220 H 320 L 260,290 H 170', bend: [320, 220], end: [170, 290] },
  { id: 'systems',     side: 'r', d: 'M 630,220 H 680 L 740,150 H 830', bend: [680, 220], end: [830, 150] },
  { id: 'web',         side: 'r', d: 'M 630,220 H 830',                  end: [830, 220] },
  { id: 'games',       side: 'r', d: 'M 630,220 H 680 L 740,290 H 830', bend: [680, 220], end: [830, 290] },
]

export function NetworkMap({ onPick }: { onPick: (id: CategoryId) => void }) {
  const { pick } = useLang()

  return (
    <svg viewBox="0 0 1000 400" className="w-full" role="img" aria-label="Mapa de red de proyectos">
      {BRANCHES.map((branch, i) => {
        const cat = categories.find((c) => c.id === branch.id)!
        const [ex, ey] = branch.end
        const labelX = branch.side === 'l' ? ex - 14 : ex + 14

        return (
          <g
            key={branch.id}
            onClick={() => onPick(branch.id)}
            className="cursor-pointer [&:hover_.st]:scale-125"
            style={{ transformOrigin: `${ex}px ${ey}px` }}
          >
            {/* vía */}
            <motion.path
              d={branch.d}
              fill="none"
              stroke={cat.hex}
              strokeWidth={9}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.35 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* estación de combinación en el codo */}
            {branch.bend && (
              <circle cx={branch.bend[0]} cy={branch.bend[1]} r={5} fill="var(--color-tunnel)" stroke={cat.hex} strokeWidth={3} />
            )}

            {/* estación terminal */}
            <motion.circle
              className="st transition-transform"
              cx={ex}
              cy={ey}
              r={11}
              fill="var(--color-tunnel)"
              stroke={cat.hex}
              strokeWidth={5}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.25 + i * 0.09, type: 'spring', stiffness: 300, damping: 16 }}
              style={{ transformOrigin: `${ex}px ${ey}px` }}
            />

            <motion.text
              x={labelX}
              y={ey + 5}
              textAnchor={branch.side === 'l' ? 'end' : 'start'}
              fill="currentColor"
              className="fill-cream/85 text-[15px] font-semibold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 + i * 0.09 }}
            >
              {cat.line} · {pick(cat.short)}
            </motion.text>
          </g>
        )
      })}

      {/* estación de combinación central */}
      <motion.g
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{ transformOrigin: '500px 220px' }}
      >
        <rect x={370} y={178} width={260} height={84} rx={42} fill="var(--color-platform)" stroke="var(--color-rail)" strokeWidth={3} />
        <text x={500} y={212} textAnchor="middle" className="fill-cream text-[30px] font-bold tracking-tight">FELIPE</text>
        <text x={500} y={243} textAnchor="middle" className="fill-cream text-[30px] font-bold tracking-tight">FIALAYRE</text>
      </motion.g>
    </svg>
  )
}
