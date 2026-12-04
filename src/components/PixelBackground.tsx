import { useMemo } from 'react'
import { useTheme } from '../theme'

/**
 * Fondo 8-bit. De noche: estrellas, luna y bichitos de luz.
 * De día: sol, nubes y pajaritos. Los edificios usan variables de color,
 * así que se repintan solos al cambiar de tema.
 */

/** PRNG determinístico: el fondo es siempre el mismo entre recargas. */
function makeRandom(seed: number) {
  let state = seed
  return () => ((state = (state * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff)
}

function Skyline({ w, fill, windows, seed }: { w: number; fill: string; windows: string; seed: number }) {
  const buildings = useMemo(() => {
    const rnd = makeRandom(seed)
    const out: { x: number; w: number; h: number }[] = []
    let x = 0
    while (x < w) {
      const bw = 24 + Math.floor(rnd() * 5) * 8
      const bh = 32 + Math.floor(rnd() * 11) * 8
      out.push({ x, w: bw, h: bh })
      x += bw + 8
    }
    return out
  }, [w, seed])

  return (
    <svg width={w} height={160} viewBox={`0 0 ${w} 160`} className="pixelated block" aria-hidden="true">
      {buildings.map((b) => (
        <g key={b.x}>
          <rect x={b.x} y={160 - b.h} width={b.w} height={b.h} fill={fill} />
          {Array.from({ length: Math.floor((b.h - 16) / 16) }).map((_, row) =>
            Array.from({ length: Math.floor((b.w - 8) / 16) }).map((_, col) => {
              if ((b.x + row * 7 + col * 13) % 5 >= 2) return null
              return (
                <rect
                  key={`${row}-${col}`}
                  x={b.x + 8 + col * 16}
                  y={160 - b.h + 12 + row * 16}
                  width={6}
                  height={8}
                  fill={windows}
                  opacity={0.85}
                />
              )
            }),
          )}
        </g>
      ))}
    </svg>
  )
}

function PixelTrain() {
  return (
    <svg width="248" height="56" viewBox="0 0 62 14" className="pixelated" aria-hidden="true">
      <rect x="1" y="3" width="26" height="8" fill="var(--color-platform)" />
      <rect x="29" y="3" width="26" height="8" fill="var(--color-platform)" />
      <rect x="1" y="3" width="26" height="2" fill="var(--color-safety)" />
      <rect x="29" y="3" width="26" height="2" fill="var(--color-safety)" />
      {[3, 9, 15, 21, 31, 37, 43, 49].map((x) => (
        <rect key={x} x={x} y="6" width="4" height="3" fill="var(--color-line-a)" />
      ))}
      <rect x="55" y="6" width="3" height="3" fill="var(--color-safety)" />
      {[4, 22, 32, 50].map((x) => (
        <rect key={x} x={x} y="11" width="4" height="2" fill="var(--color-rail)" />
      ))}
    </svg>
  )
}

/** Bichito de luz: un cuadradito que deriva y parpadea. */
function Fireflies() {
  const bugs = useMemo(() => {
    const rnd = makeRandom(41)
    return Array.from({ length: 16 }, () => ({
      left: 4 + rnd() * 92,
      top: 45 + rnd() * 45,
      delay: rnd() * 9,
      duration: 7 + rnd() * 6,
    }))
  }, [])

  return (
    <>
      {bugs.map((bug, i) => (
        <span
          key={i}
          className="firefly absolute block h-[3px] w-[3px] bg-safety"
          style={{
            left: `${bug.left}%`,
            top: `${bug.top}%`,
            animationDelay: `${bug.delay}s`,
            animationDuration: `${bug.duration}s`,
            boxShadow: '0 0 8px 2px var(--color-safety)',
          }}
        />
      ))}
    </>
  )
}

/** Pajarito pixelado: dos alas que aletean mientras cruza la pantalla. */
function Birds() {
  const birds = useMemo(() => {
    const rnd = makeRandom(97)
    return Array.from({ length: 5 }, () => ({
      top: 6 + rnd() * 28,
      delay: rnd() * 22,
      duration: 18 + rnd() * 12,
      scale: 0.7 + rnd() * 0.7,
      flap: 0.35 + rnd() * 0.3,
    }))
  }, [])

  return (
    <>
      {birds.map((bird, i) => (
        <div
          key={i}
          className="bird absolute left-0"
          style={{
            top: `${bird.top}%`,
            animationDelay: `${bird.delay}s`,
            animationDuration: `${bird.duration}s`,
          }}
        >
          <svg
            width={18 * bird.scale * 2}
            height={10 * bird.scale * 2}
            viewBox="0 0 18 10"
            className="bird-wing pixelated"
            style={{ animationDuration: `${bird.flap}s` }}
            aria-hidden="true"
          >
            <rect x="0" y="2" width="3" height="2" fill="var(--color-night)" opacity=".65" />
            <rect x="3" y="4" width="3" height="2" fill="var(--color-night)" opacity=".65" />
            <rect x="6" y="6" width="6" height="2" fill="var(--color-night)" opacity=".65" />
            <rect x="12" y="4" width="3" height="2" fill="var(--color-night)" opacity=".65" />
            <rect x="15" y="2" width="3" height="2" fill="var(--color-night)" opacity=".65" />
          </svg>
        </div>
      ))}
    </>
  )
}

function Clouds() {
  const clouds = useMemo(() => {
    const rnd = makeRandom(5)
    return Array.from({ length: 4 }, () => ({
      left: rnd() * 85,
      top: 5 + rnd() * 25,
      scale: 1 + rnd() * 1.4,
    }))
  }, [])

  return (
    <>
      {clouds.map((cloud, i) => (
        <div
          key={i}
          className="float-soft absolute"
          style={{ left: `${cloud.left}%`, top: `${cloud.top}%`, animationDelay: `${i * 1.3}s` }}
        >
          <svg
            width={64 * cloud.scale}
            height={28 * cloud.scale}
            viewBox="0 0 16 7"
            className="pixelated"
            aria-hidden="true"
          >
            <rect x="2" y="3" width="12" height="3" fill="#fff" opacity=".85" />
            <rect x="4" y="1" width="4" height="3" fill="#fff" opacity=".85" />
            <rect x="8" y="2" width="5" height="2" fill="#fff" opacity=".85" />
          </svg>
        </div>
      ))}
    </>
  )
}

export function PixelBackground() {
  const { theme } = useTheme()
  const night = theme === 'dark'

  const stars = useMemo(() => {
    const rnd = makeRandom(7)
    return Array.from({ length: 70 }, () => ({
      left: rnd() * 100,
      top: rnd() * 60,
      size: rnd() > 0.82 ? 4 : 2,
      delay: rnd() * 4,
    }))
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* cielo */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-top to-sky-bot transition-colors duration-500" />

      {night ? (
        <>
          {stars.map((star, i) => (
            <span
              key={i}
              className="star absolute bg-cream"
              style={{
                left: `${star.left}%`,
                top: `${star.top}%`,
                width: star.size,
                height: star.size,
                animationDelay: `${star.delay}s`,
              }}
            />
          ))}

          {/* luna */}
          <div className="float-soft absolute right-[12%] top-[8%]">
            <svg width="56" height="56" viewBox="0 0 14 14" className="pixelated">
              <rect x="3" y="1" width="8" height="12" fill="#fff6c9" opacity=".9" />
              <rect x="1" y="3" width="12" height="8" fill="#fff6c9" opacity=".9" />
              <rect x="4" y="4" width="2" height="2" fill="#e8dca0" />
              <rect x="8" y="7" width="3" height="2" fill="#e8dca0" />
            </svg>
          </div>

          <Fireflies />
        </>
      ) : (
        <>
          {/* sol */}
          <div className="float-soft absolute right-[12%] top-[8%]">
            <svg width="60" height="60" viewBox="0 0 15 15" className="pixelated">
              <rect x="4" y="2" width="7" height="11" fill="#ffd34d" />
              <rect x="2" y="4" width="11" height="7" fill="#ffd34d" />
              <rect x="5" y="3" width="5" height="9" fill="#fff0a8" />
            </svg>
          </div>

          <Clouds />
          <Birds />
        </>
      )}

      {/* skyline lejano */}
      <div className="skyline-far absolute bottom-24 left-0 flex w-[200%] opacity-40">
        <Skyline w={1400} seed={11} fill="var(--color-building-far)" windows="var(--color-window)" />
        <Skyline w={1400} seed={11} fill="var(--color-building-far)" windows="var(--color-window)" />
      </div>

      {/* skyline cercano */}
      <div className="skyline-near absolute bottom-10 left-0 flex w-[200%] opacity-80">
        <Skyline w={1100} seed={29} fill="var(--color-building)" windows="var(--color-window)" />
        <Skyline w={1100} seed={29} fill="var(--color-building)" windows="var(--color-window)" />
      </div>

      {/* vía y tren */}
      <div className="absolute bottom-[34px] left-0 right-0 h-[3px] bg-rail/60" />
      <div className="pixel-train absolute bottom-[36px] left-0">
        <PixelTrain />
      </div>
    </div>
  )
}
